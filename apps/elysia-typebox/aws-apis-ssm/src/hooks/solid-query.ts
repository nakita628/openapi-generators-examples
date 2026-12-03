import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAmazonSSMAddTagsToResourceKey() {
  return ['#X-Amz-Target=AmazonSSM.AddTagsToResource'] as const
}

export function getXAmzTargetAmazonSSMAssociateOpsItemRelatedItemKey() {
  return ['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem'] as const
}

export function getXAmzTargetAmazonSSMCancelCommandKey() {
  return ['#X-Amz-Target=AmazonSSM.CancelCommand'] as const
}

export function getXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionKey() {
  return ['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution'] as const
}

export function getXAmzTargetAmazonSSMCreateActivationKey() {
  return ['#X-Amz-Target=AmazonSSM.CreateActivation'] as const
}

export function getXAmzTargetAmazonSSMCreateAssociationKey() {
  return ['#X-Amz-Target=AmazonSSM.CreateAssociation'] as const
}

export function getXAmzTargetAmazonSSMCreateAssociationBatchKey() {
  return ['#X-Amz-Target=AmazonSSM.CreateAssociationBatch'] as const
}

export function getXAmzTargetAmazonSSMCreateDocumentKey() {
  return ['#X-Amz-Target=AmazonSSM.CreateDocument'] as const
}

export function getXAmzTargetAmazonSSMCreateMaintenanceWindowKey() {
  return ['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow'] as const
}

export function getXAmzTargetAmazonSSMCreateOpsItemKey() {
  return ['#X-Amz-Target=AmazonSSM.CreateOpsItem'] as const
}

export function getXAmzTargetAmazonSSMCreateOpsMetadataKey() {
  return ['#X-Amz-Target=AmazonSSM.CreateOpsMetadata'] as const
}

export function getXAmzTargetAmazonSSMCreatePatchBaselineKey() {
  return ['#X-Amz-Target=AmazonSSM.CreatePatchBaseline'] as const
}

export function getXAmzTargetAmazonSSMCreateResourceDataSyncKey() {
  return ['#X-Amz-Target=AmazonSSM.CreateResourceDataSync'] as const
}

export function getXAmzTargetAmazonSSMDeleteActivationKey() {
  return ['#X-Amz-Target=AmazonSSM.DeleteActivation'] as const
}

export function getXAmzTargetAmazonSSMDeleteAssociationKey() {
  return ['#X-Amz-Target=AmazonSSM.DeleteAssociation'] as const
}

export function getXAmzTargetAmazonSSMDeleteDocumentKey() {
  return ['#X-Amz-Target=AmazonSSM.DeleteDocument'] as const
}

export function getXAmzTargetAmazonSSMDeleteInventoryKey() {
  return ['#X-Amz-Target=AmazonSSM.DeleteInventory'] as const
}

export function getXAmzTargetAmazonSSMDeleteMaintenanceWindowKey() {
  return ['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow'] as const
}

export function getXAmzTargetAmazonSSMDeleteOpsMetadataKey() {
  return ['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata'] as const
}

export function getXAmzTargetAmazonSSMDeleteParameterKey() {
  return ['#X-Amz-Target=AmazonSSM.DeleteParameter'] as const
}

export function getXAmzTargetAmazonSSMDeleteParametersKey() {
  return ['#X-Amz-Target=AmazonSSM.DeleteParameters'] as const
}

export function getXAmzTargetAmazonSSMDeletePatchBaselineKey() {
  return ['#X-Amz-Target=AmazonSSM.DeletePatchBaseline'] as const
}

export function getXAmzTargetAmazonSSMDeleteResourceDataSyncKey() {
  return ['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync'] as const
}

export function getXAmzTargetAmazonSSMDeleteResourcePolicyKey() {
  return ['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy'] as const
}

export function getXAmzTargetAmazonSSMDeregisterManagedInstanceKey() {
  return ['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance'] as const
}

export function getXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupKey() {
  return ['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup'] as const
}

export function getXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowKey() {
  return ['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow'] as const
}

export function getXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowKey() {
  return ['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow'] as const
}

export function getXAmzTargetAmazonSSMDescribeActivationsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeActivations'] as const
}

export function getXAmzTargetAmazonSSMDescribeAssociationKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeAssociation'] as const
}

export function getXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets'] as const
}

export function getXAmzTargetAmazonSSMDescribeAssociationExecutionsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions'] as const
}

export function getXAmzTargetAmazonSSMDescribeAutomationExecutionsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions'] as const
}

export function getXAmzTargetAmazonSSMDescribeAutomationStepExecutionsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions'] as const
}

export function getXAmzTargetAmazonSSMDescribeAvailablePatchesKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches'] as const
}

export function getXAmzTargetAmazonSSMDescribeDocumentKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeDocument'] as const
}

export function getXAmzTargetAmazonSSMDescribeDocumentPermissionKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission'] as const
}

export function getXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations'] as const
}

export function getXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline'] as const
}

export function getXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus'] as const
}

export function getXAmzTargetAmazonSSMDescribeInstanceInformationKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation'] as const
}

export function getXAmzTargetAmazonSSMDescribeInstancePatchStatesKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates'] as const
}

export function getXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup'] as const
}

export function getXAmzTargetAmazonSSMDescribeInstancePatchesKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeInstancePatches'] as const
}

export function getXAmzTargetAmazonSSMDescribeInventoryDeletionsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions'] as const
}

export function getXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations'] as const
}

export function getXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks'] as const
}

export function getXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions'] as const
}

export function getXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule'] as const
}

export function getXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets'] as const
}

export function getXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks'] as const
}

export function getXAmzTargetAmazonSSMDescribeMaintenanceWindowsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows'] as const
}

export function getXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget'] as const
}

export function getXAmzTargetAmazonSSMDescribeOpsItemsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeOpsItems'] as const
}

export function getXAmzTargetAmazonSSMDescribeParametersKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeParameters'] as const
}

export function getXAmzTargetAmazonSSMDescribePatchBaselinesKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribePatchBaselines'] as const
}

export function getXAmzTargetAmazonSSMDescribePatchGroupStateKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribePatchGroupState'] as const
}

export function getXAmzTargetAmazonSSMDescribePatchGroupsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribePatchGroups'] as const
}

export function getXAmzTargetAmazonSSMDescribePatchPropertiesKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribePatchProperties'] as const
}

export function getXAmzTargetAmazonSSMDescribeSessionsKey() {
  return ['#X-Amz-Target=AmazonSSM.DescribeSessions'] as const
}

export function getXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemKey() {
  return ['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem'] as const
}

export function getXAmzTargetAmazonSSMGetAutomationExecutionKey() {
  return ['#X-Amz-Target=AmazonSSM.GetAutomationExecution'] as const
}

export function getXAmzTargetAmazonSSMGetCalendarStateKey() {
  return ['#X-Amz-Target=AmazonSSM.GetCalendarState'] as const
}

export function getXAmzTargetAmazonSSMGetCommandInvocationKey() {
  return ['#X-Amz-Target=AmazonSSM.GetCommandInvocation'] as const
}

export function getXAmzTargetAmazonSSMGetConnectionStatusKey() {
  return ['#X-Amz-Target=AmazonSSM.GetConnectionStatus'] as const
}

export function getXAmzTargetAmazonSSMGetDefaultPatchBaselineKey() {
  return ['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline'] as const
}

export function getXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceKey() {
  return ['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance'] as const
}

export function getXAmzTargetAmazonSSMGetDocumentKey() {
  return ['#X-Amz-Target=AmazonSSM.GetDocument'] as const
}

export function getXAmzTargetAmazonSSMGetInventoryKey() {
  return ['#X-Amz-Target=AmazonSSM.GetInventory'] as const
}

export function getXAmzTargetAmazonSSMGetInventorySchemaKey() {
  return ['#X-Amz-Target=AmazonSSM.GetInventorySchema'] as const
}

export function getXAmzTargetAmazonSSMGetMaintenanceWindowKey() {
  return ['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow'] as const
}

export function getXAmzTargetAmazonSSMGetMaintenanceWindowExecutionKey() {
  return ['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution'] as const
}

export function getXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskKey() {
  return ['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask'] as const
}

export function getXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationKey() {
  return ['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation'] as const
}

export function getXAmzTargetAmazonSSMGetMaintenanceWindowTaskKey() {
  return ['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask'] as const
}

export function getXAmzTargetAmazonSSMGetOpsItemKey() {
  return ['#X-Amz-Target=AmazonSSM.GetOpsItem'] as const
}

export function getXAmzTargetAmazonSSMGetOpsMetadataKey() {
  return ['#X-Amz-Target=AmazonSSM.GetOpsMetadata'] as const
}

export function getXAmzTargetAmazonSSMGetOpsSummaryKey() {
  return ['#X-Amz-Target=AmazonSSM.GetOpsSummary'] as const
}

export function getXAmzTargetAmazonSSMGetParameterKey() {
  return ['#X-Amz-Target=AmazonSSM.GetParameter'] as const
}

export function getXAmzTargetAmazonSSMGetParameterHistoryKey() {
  return ['#X-Amz-Target=AmazonSSM.GetParameterHistory'] as const
}

export function getXAmzTargetAmazonSSMGetParametersKey() {
  return ['#X-Amz-Target=AmazonSSM.GetParameters'] as const
}

export function getXAmzTargetAmazonSSMGetParametersByPathKey() {
  return ['#X-Amz-Target=AmazonSSM.GetParametersByPath'] as const
}

export function getXAmzTargetAmazonSSMGetPatchBaselineKey() {
  return ['#X-Amz-Target=AmazonSSM.GetPatchBaseline'] as const
}

export function getXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupKey() {
  return ['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup'] as const
}

export function getXAmzTargetAmazonSSMGetResourcePoliciesKey() {
  return ['#X-Amz-Target=AmazonSSM.GetResourcePolicies'] as const
}

export function getXAmzTargetAmazonSSMGetServiceSettingKey() {
  return ['#X-Amz-Target=AmazonSSM.GetServiceSetting'] as const
}

export function getXAmzTargetAmazonSSMLabelParameterVersionKey() {
  return ['#X-Amz-Target=AmazonSSM.LabelParameterVersion'] as const
}

export function getXAmzTargetAmazonSSMListAssociationVersionsKey() {
  return ['#X-Amz-Target=AmazonSSM.ListAssociationVersions'] as const
}

export function getXAmzTargetAmazonSSMListAssociationsKey() {
  return ['#X-Amz-Target=AmazonSSM.ListAssociations'] as const
}

export function getXAmzTargetAmazonSSMListCommandInvocationsKey() {
  return ['#X-Amz-Target=AmazonSSM.ListCommandInvocations'] as const
}

export function getXAmzTargetAmazonSSMListCommandsKey() {
  return ['#X-Amz-Target=AmazonSSM.ListCommands'] as const
}

export function getXAmzTargetAmazonSSMListComplianceItemsKey() {
  return ['#X-Amz-Target=AmazonSSM.ListComplianceItems'] as const
}

export function getXAmzTargetAmazonSSMListComplianceSummariesKey() {
  return ['#X-Amz-Target=AmazonSSM.ListComplianceSummaries'] as const
}

export function getXAmzTargetAmazonSSMListDocumentMetadataHistoryKey() {
  return ['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory'] as const
}

export function getXAmzTargetAmazonSSMListDocumentVersionsKey() {
  return ['#X-Amz-Target=AmazonSSM.ListDocumentVersions'] as const
}

export function getXAmzTargetAmazonSSMListDocumentsKey() {
  return ['#X-Amz-Target=AmazonSSM.ListDocuments'] as const
}

export function getXAmzTargetAmazonSSMListInventoryEntriesKey() {
  return ['#X-Amz-Target=AmazonSSM.ListInventoryEntries'] as const
}

export function getXAmzTargetAmazonSSMListOpsItemEventsKey() {
  return ['#X-Amz-Target=AmazonSSM.ListOpsItemEvents'] as const
}

export function getXAmzTargetAmazonSSMListOpsItemRelatedItemsKey() {
  return ['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems'] as const
}

export function getXAmzTargetAmazonSSMListOpsMetadataKey() {
  return ['#X-Amz-Target=AmazonSSM.ListOpsMetadata'] as const
}

export function getXAmzTargetAmazonSSMListResourceComplianceSummariesKey() {
  return ['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries'] as const
}

export function getXAmzTargetAmazonSSMListResourceDataSyncKey() {
  return ['#X-Amz-Target=AmazonSSM.ListResourceDataSync'] as const
}

export function getXAmzTargetAmazonSSMListTagsForResourceKey() {
  return ['#X-Amz-Target=AmazonSSM.ListTagsForResource'] as const
}

export function getXAmzTargetAmazonSSMModifyDocumentPermissionKey() {
  return ['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission'] as const
}

export function getXAmzTargetAmazonSSMPutComplianceItemsKey() {
  return ['#X-Amz-Target=AmazonSSM.PutComplianceItems'] as const
}

export function getXAmzTargetAmazonSSMPutInventoryKey() {
  return ['#X-Amz-Target=AmazonSSM.PutInventory'] as const
}

export function getXAmzTargetAmazonSSMPutParameterKey() {
  return ['#X-Amz-Target=AmazonSSM.PutParameter'] as const
}

export function getXAmzTargetAmazonSSMPutResourcePolicyKey() {
  return ['#X-Amz-Target=AmazonSSM.PutResourcePolicy'] as const
}

export function getXAmzTargetAmazonSSMRegisterDefaultPatchBaselineKey() {
  return ['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline'] as const
}

export function getXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupKey() {
  return ['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup'] as const
}

export function getXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowKey() {
  return ['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow'] as const
}

export function getXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowKey() {
  return ['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow'] as const
}

export function getXAmzTargetAmazonSSMRemoveTagsFromResourceKey() {
  return ['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource'] as const
}

export function getXAmzTargetAmazonSSMResetServiceSettingKey() {
  return ['#X-Amz-Target=AmazonSSM.ResetServiceSetting'] as const
}

export function getXAmzTargetAmazonSSMResumeSessionKey() {
  return ['#X-Amz-Target=AmazonSSM.ResumeSession'] as const
}

export function getXAmzTargetAmazonSSMSendAutomationSignalKey() {
  return ['#X-Amz-Target=AmazonSSM.SendAutomationSignal'] as const
}

export function getXAmzTargetAmazonSSMSendCommandKey() {
  return ['#X-Amz-Target=AmazonSSM.SendCommand'] as const
}

export function getXAmzTargetAmazonSSMStartAssociationsOnceKey() {
  return ['#X-Amz-Target=AmazonSSM.StartAssociationsOnce'] as const
}

export function getXAmzTargetAmazonSSMStartAutomationExecutionKey() {
  return ['#X-Amz-Target=AmazonSSM.StartAutomationExecution'] as const
}

export function getXAmzTargetAmazonSSMStartChangeRequestExecutionKey() {
  return ['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution'] as const
}

export function getXAmzTargetAmazonSSMStartSessionKey() {
  return ['#X-Amz-Target=AmazonSSM.StartSession'] as const
}

export function getXAmzTargetAmazonSSMStopAutomationExecutionKey() {
  return ['#X-Amz-Target=AmazonSSM.StopAutomationExecution'] as const
}

export function getXAmzTargetAmazonSSMTerminateSessionKey() {
  return ['#X-Amz-Target=AmazonSSM.TerminateSession'] as const
}

export function getXAmzTargetAmazonSSMUnlabelParameterVersionKey() {
  return ['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion'] as const
}

export function getXAmzTargetAmazonSSMUpdateAssociationKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateAssociation'] as const
}

export function getXAmzTargetAmazonSSMUpdateAssociationStatusKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus'] as const
}

export function getXAmzTargetAmazonSSMUpdateDocumentKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateDocument'] as const
}

export function getXAmzTargetAmazonSSMUpdateDocumentDefaultVersionKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion'] as const
}

export function getXAmzTargetAmazonSSMUpdateDocumentMetadataKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata'] as const
}

export function getXAmzTargetAmazonSSMUpdateMaintenanceWindowKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow'] as const
}

export function getXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget'] as const
}

export function getXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask'] as const
}

export function getXAmzTargetAmazonSSMUpdateManagedInstanceRoleKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole'] as const
}

export function getXAmzTargetAmazonSSMUpdateOpsItemKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateOpsItem'] as const
}

export function getXAmzTargetAmazonSSMUpdateOpsMetadataKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata'] as const
}

export function getXAmzTargetAmazonSSMUpdatePatchBaselineKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline'] as const
}

export function getXAmzTargetAmazonSSMUpdateResourceDataSyncKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync'] as const
}

export function getXAmzTargetAmazonSSMUpdateServiceSettingKey() {
  return ['#X-Amz-Target=AmazonSSM.UpdateServiceSetting'] as const
}

export function getPostXAmzTargetAmazonSSMAddTagsToResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.AddTagsToResource',
    '/#X-Amz-Target=AmazonSSM.AddTagsToResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMAddTagsToResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMAddTagsToResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.AddTagsToResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMAddTagsToResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMAddTagsToResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMAssociateOpsItemRelatedItemMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem',
    '/#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMAssociateOpsItemRelatedItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMAssociateOpsItemRelatedItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMAssociateOpsItemRelatedItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMAssociateOpsItemRelatedItemMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCancelCommandMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CancelCommand',
    '/#X-Amz-Target=AmazonSSM.CancelCommand',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCancelCommandMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCancelCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.CancelCommand'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCancelCommand<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMCancelCommandMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution',
    '/#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCancelMaintenanceWindowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCreateActivationMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateActivation',
    '/#X-Amz-Target=AmazonSSM.CreateActivation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCreateActivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCreateActivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateActivation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCreateActivation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMCreateActivationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCreateAssociationMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateAssociation',
    '/#X-Amz-Target=AmazonSSM.CreateAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCreateAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCreateAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateAssociation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCreateAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMCreateAssociationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCreateAssociationBatchMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateAssociationBatch',
    '/#X-Amz-Target=AmazonSSM.CreateAssociationBatch',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCreateAssociationBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCreateAssociationBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateAssociationBatch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCreateAssociationBatch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMCreateAssociationBatchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCreateDocumentMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateDocument',
    '/#X-Amz-Target=AmazonSSM.CreateDocument',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCreateDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCreateDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateDocument'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCreateDocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMCreateDocumentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCreateMaintenanceWindowMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCreateMaintenanceWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCreateMaintenanceWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCreateMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMCreateMaintenanceWindowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCreateOpsItemMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateOpsItem',
    '/#X-Amz-Target=AmazonSSM.CreateOpsItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCreateOpsItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCreateOpsItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateOpsItem'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCreateOpsItem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMCreateOpsItemMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCreateOpsMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateOpsMetadata',
    '/#X-Amz-Target=AmazonSSM.CreateOpsMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCreateOpsMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCreateOpsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateOpsMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCreateOpsMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMCreateOpsMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCreatePatchBaselineMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreatePatchBaseline',
    '/#X-Amz-Target=AmazonSSM.CreatePatchBaseline',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCreatePatchBaselineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCreatePatchBaselineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreatePatchBaseline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCreatePatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMCreatePatchBaselineMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMCreateResourceDataSyncMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateResourceDataSync',
    '/#X-Amz-Target=AmazonSSM.CreateResourceDataSync',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMCreateResourceDataSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMCreateResourceDataSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateResourceDataSync'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMCreateResourceDataSync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMCreateResourceDataSyncMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeleteActivationMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteActivation',
    '/#X-Amz-Target=AmazonSSM.DeleteActivation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeleteActivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeleteActivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteActivation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeleteActivation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeleteActivationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeleteAssociationMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteAssociation',
    '/#X-Amz-Target=AmazonSSM.DeleteAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeleteAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeleteAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteAssociation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeleteAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeleteAssociationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeleteDocumentMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteDocument',
    '/#X-Amz-Target=AmazonSSM.DeleteDocument',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeleteDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeleteDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteDocument'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeleteDocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeleteDocumentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeleteInventoryMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteInventory',
    '/#X-Amz-Target=AmazonSSM.DeleteInventory',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeleteInventoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeleteInventoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteInventory'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeleteInventory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeleteInventoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeleteMaintenanceWindowMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeleteMaintenanceWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeleteMaintenanceWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeleteMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeleteMaintenanceWindowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeleteOpsMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteOpsMetadata',
    '/#X-Amz-Target=AmazonSSM.DeleteOpsMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeleteOpsMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeleteOpsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeleteOpsMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeleteOpsMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeleteParameterMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteParameter',
    '/#X-Amz-Target=AmazonSSM.DeleteParameter',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeleteParameterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeleteParameterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteParameter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeleteParameter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeleteParameterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeleteParametersMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteParameters',
    '/#X-Amz-Target=AmazonSSM.DeleteParameters',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeleteParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeleteParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteParameters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeleteParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeleteParametersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeletePatchBaselineMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeletePatchBaseline',
    '/#X-Amz-Target=AmazonSSM.DeletePatchBaseline',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeletePatchBaselineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeletePatchBaselineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeletePatchBaseline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeletePatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeletePatchBaselineMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeleteResourceDataSyncMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteResourceDataSync',
    '/#X-Amz-Target=AmazonSSM.DeleteResourceDataSync',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeleteResourceDataSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeleteResourceDataSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeleteResourceDataSync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeleteResourceDataSyncMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeleteResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteResourcePolicy',
    '/#X-Amz-Target=AmazonSSM.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeleteResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeleteResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeleteResourcePolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeregisterManagedInstanceMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeregisterManagedInstance',
    '/#X-Amz-Target=AmazonSSM.DeregisterManagedInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeregisterManagedInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeregisterManagedInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DeregisterManagedInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeregisterManagedInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDeregisterManagedInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
    '/#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeActivationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeActivations',
    '/#X-Amz-Target=AmazonSSM.DescribeActivations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeActivationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeActivationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeActivations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeActivations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeActivationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeAssociationMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAssociation',
    '/#X-Amz-Target=AmazonSSM.DescribeAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeAssociation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeAssociationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
    '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeAssociationExecutionTargets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeAssociationExecutionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions',
    '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeAssociationExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeAssociationExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeAssociationExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeAssociationExecutionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeAutomationExecutionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions',
    '/#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeAutomationExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeAutomationExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeAutomationExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeAutomationExecutionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeAutomationStepExecutionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions',
    '/#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeAutomationStepExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeAutomationStepExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeAutomationStepExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeAutomationStepExecutionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeAvailablePatchesMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAvailablePatches',
    '/#X-Amz-Target=AmazonSSM.DescribeAvailablePatches',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeAvailablePatchesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeAvailablePatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeAvailablePatches<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeAvailablePatchesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeDocumentMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeDocument',
    '/#X-Amz-Target=AmazonSSM.DescribeDocument',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeDocumentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeDocument'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeDocument<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeDocumentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeDocumentPermissionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeDocumentPermission',
    '/#X-Amz-Target=AmazonSSM.DescribeDocumentPermission',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeDocumentPermissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeDocumentPermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeDocumentPermission'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeDocumentPermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeDocumentPermissionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
    '/#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline',
    '/#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
    '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeInstanceAssociationsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeInstanceInformationMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInstanceInformation',
    '/#X-Amz-Target=AmazonSSM.DescribeInstanceInformation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeInstanceInformationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeInstanceInformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeInstanceInformation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeInstanceInformation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeInstanceInformationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
    '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeInstancePatchStates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup',
    '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeInstancePatchesMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInstancePatches',
    '/#X-Amz-Target=AmazonSSM.DescribeInstancePatches',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeInstancePatchesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeInstancePatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeInstancePatches'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeInstancePatches<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeInstancePatchesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeInventoryDeletionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
    '/#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeInventoryDeletionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeInventoryDeletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeInventoryDeletions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeInventoryDeletionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeMaintenanceWindowSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTargets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTasks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeMaintenanceWindows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTarget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeOpsItemsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeOpsItems',
    '/#X-Amz-Target=AmazonSSM.DescribeOpsItems',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeOpsItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeOpsItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeOpsItems'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeOpsItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeOpsItemsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeParametersMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeParameters',
    '/#X-Amz-Target=AmazonSSM.DescribeParameters',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeParameters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeParametersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribePatchBaselinesMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribePatchBaselines',
    '/#X-Amz-Target=AmazonSSM.DescribePatchBaselines',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribePatchBaselinesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribePatchBaselinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribePatchBaselines'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribePatchBaselines<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribePatchBaselinesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribePatchGroupStateMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribePatchGroupState',
    '/#X-Amz-Target=AmazonSSM.DescribePatchGroupState',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribePatchGroupStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribePatchGroupStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribePatchGroupState'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribePatchGroupState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribePatchGroupStateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribePatchGroupsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribePatchGroups',
    '/#X-Amz-Target=AmazonSSM.DescribePatchGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribePatchGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribePatchGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribePatchGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribePatchGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribePatchGroupsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribePatchPropertiesMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribePatchProperties',
    '/#X-Amz-Target=AmazonSSM.DescribePatchProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribePatchPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribePatchPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribePatchProperties'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribePatchProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribePatchPropertiesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDescribeSessionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeSessions',
    '/#X-Amz-Target=AmazonSSM.DescribeSessions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDescribeSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDescribeSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeSessions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDescribeSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMDescribeSessionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem',
    '/#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMDisassociateOpsItemRelatedItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetAutomationExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetAutomationExecution',
    '/#X-Amz-Target=AmazonSSM.GetAutomationExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetAutomationExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetAutomationExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetAutomationExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetAutomationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetAutomationExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetCalendarStateMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetCalendarState',
    '/#X-Amz-Target=AmazonSSM.GetCalendarState',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetCalendarStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetCalendarStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetCalendarState'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetCalendarState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetCalendarStateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetCommandInvocationMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetCommandInvocation',
    '/#X-Amz-Target=AmazonSSM.GetCommandInvocation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetCommandInvocationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetCommandInvocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetCommandInvocation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetCommandInvocation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetCommandInvocationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetConnectionStatusMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetConnectionStatus',
    '/#X-Amz-Target=AmazonSSM.GetConnectionStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetConnectionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetConnectionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetConnectionStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetConnectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetConnectionStatusMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetDefaultPatchBaselineMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline',
    '/#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetDefaultPatchBaselineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetDefaultPatchBaselineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetDefaultPatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetDefaultPatchBaselineMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance',
    '/#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetDocumentMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetDocument',
    '/#X-Amz-Target=AmazonSSM.GetDocument',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetDocument'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetDocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetDocumentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetInventoryMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetInventory',
    '/#X-Amz-Target=AmazonSSM.GetInventory',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetInventoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetInventoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetInventory'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetInventory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetInventoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetInventorySchemaMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetInventorySchema',
    '/#X-Amz-Target=AmazonSSM.GetInventorySchema',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetInventorySchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetInventorySchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetInventorySchema'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetInventorySchema<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetInventorySchemaMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetMaintenanceWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetMaintenanceWindowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution',
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetMaintenanceWindowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask',
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTask<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation',
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowTaskMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask',
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetMaintenanceWindowTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetMaintenanceWindowTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetMaintenanceWindowTaskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetOpsItemMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetOpsItem',
    '/#X-Amz-Target=AmazonSSM.GetOpsItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetOpsItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetOpsItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetOpsItem'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetOpsItem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetOpsItemMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetOpsMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetOpsMetadata',
    '/#X-Amz-Target=AmazonSSM.GetOpsMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetOpsMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetOpsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetOpsMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetOpsMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetOpsMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetOpsSummaryMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetOpsSummary',
    '/#X-Amz-Target=AmazonSSM.GetOpsSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetOpsSummaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetOpsSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetOpsSummary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetOpsSummary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetOpsSummaryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetParameterMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetParameter',
    '/#X-Amz-Target=AmazonSSM.GetParameter',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetParameterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetParameterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetParameter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetParameter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetParameterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetParameterHistoryMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetParameterHistory',
    '/#X-Amz-Target=AmazonSSM.GetParameterHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetParameterHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetParameterHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetParameterHistory'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetParameterHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetParameterHistoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetParametersMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetParameters',
    '/#X-Amz-Target=AmazonSSM.GetParameters',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetParametersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetParameters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetParametersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetParametersByPathMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetParametersByPath',
    '/#X-Amz-Target=AmazonSSM.GetParametersByPath',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetParametersByPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetParametersByPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetParametersByPath'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetParametersByPath<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetParametersByPathMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetPatchBaselineMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetPatchBaseline',
    '/#X-Amz-Target=AmazonSSM.GetPatchBaseline',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetPatchBaselineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetPatchBaselineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetPatchBaseline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetPatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetPatchBaselineMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup',
    '/#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetPatchBaselineForPatchGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetResourcePoliciesMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetResourcePolicies',
    '/#X-Amz-Target=AmazonSSM.GetResourcePolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetResourcePoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetResourcePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetResourcePolicies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetResourcePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetResourcePoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMGetServiceSettingMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetServiceSetting',
    '/#X-Amz-Target=AmazonSSM.GetServiceSetting',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMGetServiceSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMGetServiceSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetServiceSetting'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMGetServiceSetting<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMGetServiceSettingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMLabelParameterVersionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.LabelParameterVersion',
    '/#X-Amz-Target=AmazonSSM.LabelParameterVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMLabelParameterVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMLabelParameterVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.LabelParameterVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMLabelParameterVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMLabelParameterVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListAssociationVersionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListAssociationVersions',
    '/#X-Amz-Target=AmazonSSM.ListAssociationVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListAssociationVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListAssociationVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListAssociationVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListAssociationVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListAssociationVersionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListAssociationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListAssociations',
    '/#X-Amz-Target=AmazonSSM.ListAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListAssociations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListAssociationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListCommandInvocationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListCommandInvocations',
    '/#X-Amz-Target=AmazonSSM.ListCommandInvocations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListCommandInvocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListCommandInvocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListCommandInvocations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListCommandInvocations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListCommandInvocationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListCommandsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListCommands',
    '/#X-Amz-Target=AmazonSSM.ListCommands',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListCommandsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListCommandsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListCommands'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListCommands<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListCommandsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListComplianceItemsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListComplianceItems',
    '/#X-Amz-Target=AmazonSSM.ListComplianceItems',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListComplianceItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListComplianceItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListComplianceItems'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListComplianceItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListComplianceItemsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListComplianceSummariesMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListComplianceSummaries',
    '/#X-Amz-Target=AmazonSSM.ListComplianceSummaries',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListComplianceSummariesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListComplianceSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListComplianceSummaries'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListComplianceSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListComplianceSummariesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListDocumentMetadataHistoryMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
    '/#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListDocumentMetadataHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListDocumentMetadataHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListDocumentMetadataHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListDocumentMetadataHistoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListDocumentVersionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListDocumentVersions',
    '/#X-Amz-Target=AmazonSSM.ListDocumentVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListDocumentVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListDocumentVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListDocumentVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListDocumentVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListDocumentVersionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListDocumentsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListDocuments',
    '/#X-Amz-Target=AmazonSSM.ListDocuments',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListDocuments'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListDocuments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListDocumentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListInventoryEntriesMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListInventoryEntries',
    '/#X-Amz-Target=AmazonSSM.ListInventoryEntries',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListInventoryEntriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListInventoryEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListInventoryEntries'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListInventoryEntries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListInventoryEntriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListOpsItemEventsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListOpsItemEvents',
    '/#X-Amz-Target=AmazonSSM.ListOpsItemEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListOpsItemEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListOpsItemEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListOpsItemEvents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListOpsItemEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListOpsItemEventsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListOpsItemRelatedItemsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems',
    '/#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListOpsItemRelatedItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListOpsItemRelatedItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListOpsItemRelatedItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListOpsItemRelatedItemsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListOpsMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListOpsMetadata',
    '/#X-Amz-Target=AmazonSSM.ListOpsMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListOpsMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListOpsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListOpsMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListOpsMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListOpsMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListResourceComplianceSummariesMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries',
    '/#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListResourceComplianceSummariesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListResourceComplianceSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListResourceComplianceSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMListResourceComplianceSummariesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListResourceDataSyncMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListResourceDataSync',
    '/#X-Amz-Target=AmazonSSM.ListResourceDataSync',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListResourceDataSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListResourceDataSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListResourceDataSync'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListResourceDataSync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListResourceDataSyncMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListTagsForResource',
    '/#X-Amz-Target=AmazonSSM.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMListTagsForResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMModifyDocumentPermissionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ModifyDocumentPermission',
    '/#X-Amz-Target=AmazonSSM.ModifyDocumentPermission',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMModifyDocumentPermissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMModifyDocumentPermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMModifyDocumentPermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMModifyDocumentPermissionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMPutComplianceItemsMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.PutComplianceItems',
    '/#X-Amz-Target=AmazonSSM.PutComplianceItems',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMPutComplianceItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMPutComplianceItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.PutComplianceItems'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMPutComplianceItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMPutComplianceItemsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMPutInventoryMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.PutInventory',
    '/#X-Amz-Target=AmazonSSM.PutInventory',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMPutInventoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMPutInventoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.PutInventory'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMPutInventory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMPutInventoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMPutParameterMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.PutParameter',
    '/#X-Amz-Target=AmazonSSM.PutParameter',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMPutParameterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMPutParameterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.PutParameter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMPutParameter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMPutParameterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMPutResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.PutResourcePolicy',
    '/#X-Amz-Target=AmazonSSM.PutResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMPutResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMPutResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.PutResourcePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMPutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMPutResourcePolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMRegisterDefaultPatchBaselineMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline',
    '/#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMRegisterDefaultPatchBaselineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMRegisterDefaultPatchBaselineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMRegisterDefaultPatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMRegisterDefaultPatchBaselineMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup',
    '/#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMRemoveTagsFromResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.RemoveTagsFromResource',
    '/#X-Amz-Target=AmazonSSM.RemoveTagsFromResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMRemoveTagsFromResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMRemoveTagsFromResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMRemoveTagsFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMRemoveTagsFromResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMResetServiceSettingMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ResetServiceSetting',
    '/#X-Amz-Target=AmazonSSM.ResetServiceSetting',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMResetServiceSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMResetServiceSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ResetServiceSetting'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMResetServiceSetting<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMResetServiceSettingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMResumeSessionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ResumeSession',
    '/#X-Amz-Target=AmazonSSM.ResumeSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMResumeSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMResumeSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.ResumeSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMResumeSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMResumeSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMSendAutomationSignalMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.SendAutomationSignal',
    '/#X-Amz-Target=AmazonSSM.SendAutomationSignal',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMSendAutomationSignalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMSendAutomationSignalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.SendAutomationSignal'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMSendAutomationSignal<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMSendAutomationSignalMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMSendCommandMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.SendCommand',
    '/#X-Amz-Target=AmazonSSM.SendCommand',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMSendCommandMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMSendCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.SendCommand'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMSendCommand<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMSendCommandMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMStartAssociationsOnceMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.StartAssociationsOnce',
    '/#X-Amz-Target=AmazonSSM.StartAssociationsOnce',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMStartAssociationsOnceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMStartAssociationsOnceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.StartAssociationsOnce'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMStartAssociationsOnce<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMStartAssociationsOnceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMStartAutomationExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.StartAutomationExecution',
    '/#X-Amz-Target=AmazonSSM.StartAutomationExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMStartAutomationExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMStartAutomationExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.StartAutomationExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMStartAutomationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMStartAutomationExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMStartChangeRequestExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.StartChangeRequestExecution',
    '/#X-Amz-Target=AmazonSSM.StartChangeRequestExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMStartChangeRequestExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMStartChangeRequestExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.StartChangeRequestExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMStartChangeRequestExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMStartChangeRequestExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMStartSessionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.StartSession',
    '/#X-Amz-Target=AmazonSSM.StartSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMStartSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMStartSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.StartSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMStartSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMStartSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMStopAutomationExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.StopAutomationExecution',
    '/#X-Amz-Target=AmazonSSM.StopAutomationExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMStopAutomationExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMStopAutomationExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.StopAutomationExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMStopAutomationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMStopAutomationExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMTerminateSessionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.TerminateSession',
    '/#X-Amz-Target=AmazonSSM.TerminateSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMTerminateSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMTerminateSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.TerminateSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMTerminateSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMTerminateSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUnlabelParameterVersionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UnlabelParameterVersion',
    '/#X-Amz-Target=AmazonSSM.UnlabelParameterVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUnlabelParameterVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUnlabelParameterVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUnlabelParameterVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUnlabelParameterVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateAssociationMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateAssociation',
    '/#X-Amz-Target=AmazonSSM.UpdateAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateAssociation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateAssociationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateAssociationStatusMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateAssociationStatus',
    '/#X-Amz-Target=AmazonSSM.UpdateAssociationStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateAssociationStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateAssociationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateAssociationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateAssociationStatusMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateDocumentMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateDocument',
    '/#X-Amz-Target=AmazonSSM.UpdateDocument',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateDocument'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateDocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateDocumentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateDocumentDefaultVersionMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion',
    '/#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateDocumentDefaultVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateDocumentDefaultVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateDocumentDefaultVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateDocumentDefaultVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateDocumentMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata',
    '/#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateDocumentMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateDocumentMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateDocumentMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateDocumentMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget',
    '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTarget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask',
    '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateManagedInstanceRoleMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole',
    '/#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateManagedInstanceRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateManagedInstanceRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateManagedInstanceRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateManagedInstanceRoleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateOpsItemMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateOpsItem',
    '/#X-Amz-Target=AmazonSSM.UpdateOpsItem',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateOpsItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateOpsItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateOpsItem'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateOpsItem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateOpsItemMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateOpsMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateOpsMetadata',
    '/#X-Amz-Target=AmazonSSM.UpdateOpsMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateOpsMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateOpsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateOpsMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateOpsMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdatePatchBaselineMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdatePatchBaseline',
    '/#X-Amz-Target=AmazonSSM.UpdatePatchBaseline',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdatePatchBaselineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdatePatchBaselineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdatePatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdatePatchBaselineMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateResourceDataSyncMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateResourceDataSync',
    '/#X-Amz-Target=AmazonSSM.UpdateResourceDataSync',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateResourceDataSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateResourceDataSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateResourceDataSync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateResourceDataSyncMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAmazonSSMUpdateServiceSettingMutationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateServiceSetting',
    '/#X-Amz-Target=AmazonSSM.UpdateServiceSetting',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonSSMUpdateServiceSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonSSMUpdateServiceSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateServiceSetting'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonSSMUpdateServiceSetting<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAmazonSSMUpdateServiceSettingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
