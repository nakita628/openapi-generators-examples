import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAmazonSSMAddTagsToResourceKey() {
  return [
    '#X-Amz-Target=AmazonSSM.AddTagsToResource',
    '/#X-Amz-Target=AmazonSSM.AddTagsToResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMAddTagsToResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMAddTagsToResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.AddTagsToResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.AddTagsToResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMAssociateOpsItemRelatedItemKey() {
  return [
    '#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem',
    '/#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMAssociateOpsItemRelatedItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMAssociateOpsItemRelatedItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCancelCommandKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CancelCommand',
    '/#X-Amz-Target=AmazonSSM.CancelCommand',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCancelCommand<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCancelCommandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CancelCommand']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.CancelCommand'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution',
    '/#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCancelMaintenanceWindowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCancelMaintenanceWindowExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCreateActivationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateActivation',
    '/#X-Amz-Target=AmazonSSM.CreateActivation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCreateActivation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCreateActivationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateActivation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateActivation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCreateAssociationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateAssociation',
    '/#X-Amz-Target=AmazonSSM.CreateAssociation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCreateAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCreateAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateAssociation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCreateAssociationBatchKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateAssociationBatch',
    '/#X-Amz-Target=AmazonSSM.CreateAssociationBatch',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCreateAssociationBatch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCreateAssociationBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateAssociationBatch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateAssociationBatch'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCreateDocumentKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateDocument',
    '/#X-Amz-Target=AmazonSSM.CreateDocument',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCreateDocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCreateDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateDocument']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateDocument'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCreateMaintenanceWindowKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCreateMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCreateMaintenanceWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCreateOpsItemKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateOpsItem',
    '/#X-Amz-Target=AmazonSSM.CreateOpsItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCreateOpsItem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCreateOpsItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsItem']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateOpsItem'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCreateOpsMetadataKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateOpsMetadata',
    '/#X-Amz-Target=AmazonSSM.CreateOpsMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCreateOpsMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCreateOpsMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateOpsMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateOpsMetadata'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCreatePatchBaselineKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreatePatchBaseline',
    '/#X-Amz-Target=AmazonSSM.CreatePatchBaseline',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCreatePatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCreatePatchBaselineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreatePatchBaseline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreatePatchBaseline'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMCreateResourceDataSyncKey() {
  return [
    '#X-Amz-Target=AmazonSSM.CreateResourceDataSync',
    '/#X-Amz-Target=AmazonSSM.CreateResourceDataSync',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMCreateResourceDataSync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMCreateResourceDataSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.CreateResourceDataSync']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.CreateResourceDataSync'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeleteActivationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteActivation',
    '/#X-Amz-Target=AmazonSSM.DeleteActivation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeleteActivation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeleteActivationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteActivation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteActivation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeleteAssociationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteAssociation',
    '/#X-Amz-Target=AmazonSSM.DeleteAssociation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeleteAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeleteAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteAssociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteAssociation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeleteDocumentKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteDocument',
    '/#X-Amz-Target=AmazonSSM.DeleteDocument',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeleteDocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeleteDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteDocument']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteDocument'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeleteInventoryKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteInventory',
    '/#X-Amz-Target=AmazonSSM.DeleteInventory',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeleteInventory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeleteInventoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteInventory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteInventory'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeleteMaintenanceWindowKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeleteMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeleteMaintenanceWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeleteOpsMetadataKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteOpsMetadata',
    '/#X-Amz-Target=AmazonSSM.DeleteOpsMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeleteOpsMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeleteOpsMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteOpsMetadata'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeleteParameterKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteParameter',
    '/#X-Amz-Target=AmazonSSM.DeleteParameter',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeleteParameter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeleteParameterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteParameter'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeleteParametersKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteParameters',
    '/#X-Amz-Target=AmazonSSM.DeleteParameters',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeleteParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeleteParametersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteParameters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteParameters'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeletePatchBaselineKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeletePatchBaseline',
    '/#X-Amz-Target=AmazonSSM.DeletePatchBaseline',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeletePatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeletePatchBaselineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeletePatchBaseline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeletePatchBaseline'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeleteResourceDataSyncKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteResourceDataSync',
    '/#X-Amz-Target=AmazonSSM.DeleteResourceDataSync',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeleteResourceDataSync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeleteResourceDataSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteResourceDataSync'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeleteResourcePolicyKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeleteResourcePolicy',
    '/#X-Amz-Target=AmazonSSM.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeleteResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DeleteResourcePolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeregisterManagedInstanceKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeregisterManagedInstance',
    '/#X-Amz-Target=AmazonSSM.DeregisterManagedInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeregisterManagedInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeregisterManagedInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterManagedInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DeregisterManagedInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
    '/#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeActivationsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeActivations',
    '/#X-Amz-Target=AmazonSSM.DescribeActivations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeActivations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeActivationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeActivations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeActivations'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeAssociationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAssociation',
    '/#X-Amz-Target=AmazonSSM.DescribeAssociation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeAssociation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
    '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeAssociationExecutionTargets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeAssociationExecutionsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions',
    '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeAssociationExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeAssociationExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeAutomationExecutionsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions',
    '/#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeAutomationExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeAutomationExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeAutomationStepExecutionsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions',
    '/#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeAutomationStepExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeAutomationStepExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeAvailablePatchesKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeAvailablePatches',
    '/#X-Amz-Target=AmazonSSM.DescribeAvailablePatches',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeAvailablePatches<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeAvailablePatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeAvailablePatches']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeAvailablePatches'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeDocumentKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeDocument',
    '/#X-Amz-Target=AmazonSSM.DescribeDocument',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeDocument<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocument']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeDocument'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeDocumentPermissionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeDocumentPermission',
    '/#X-Amz-Target=AmazonSSM.DescribeDocumentPermission',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeDocumentPermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeDocumentPermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeDocumentPermission']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeDocumentPermission'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
    '/#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline',
    '/#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
    '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeInstanceAssociationsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeInstanceInformationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInstanceInformation',
    '/#X-Amz-Target=AmazonSSM.DescribeInstanceInformation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeInstanceInformation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeInstanceInformationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstanceInformation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeInstanceInformation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
    '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeInstancePatchStates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup',
    '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeInstancePatchesKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInstancePatches',
    '/#X-Amz-Target=AmazonSSM.DescribeInstancePatches',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeInstancePatches<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeInstancePatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInstancePatches']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeInstancePatches'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeInventoryDeletionsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
    '/#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeInventoryDeletions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeInventoryDeletionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeMaintenanceWindowSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeMaintenanceWindowTargets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeMaintenanceWindowTasks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeMaintenanceWindows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget',
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTarget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeOpsItemsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeOpsItems',
    '/#X-Amz-Target=AmazonSSM.DescribeOpsItems',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeOpsItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeOpsItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeOpsItems']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeOpsItems'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeParametersKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeParameters',
    '/#X-Amz-Target=AmazonSSM.DescribeParameters',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeParametersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeParameters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeParameters'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribePatchBaselinesKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribePatchBaselines',
    '/#X-Amz-Target=AmazonSSM.DescribePatchBaselines',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribePatchBaselines<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribePatchBaselinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchBaselines']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribePatchBaselines'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribePatchGroupStateKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribePatchGroupState',
    '/#X-Amz-Target=AmazonSSM.DescribePatchGroupState',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribePatchGroupState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribePatchGroupStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroupState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribePatchGroupState'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribePatchGroupsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribePatchGroups',
    '/#X-Amz-Target=AmazonSSM.DescribePatchGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribePatchGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribePatchGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribePatchGroups'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribePatchPropertiesKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribePatchProperties',
    '/#X-Amz-Target=AmazonSSM.DescribePatchProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribePatchProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribePatchPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribePatchProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DescribePatchProperties'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDescribeSessionsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DescribeSessions',
    '/#X-Amz-Target=AmazonSSM.DescribeSessions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDescribeSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDescribeSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DescribeSessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.DescribeSessions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemKey() {
  return [
    '#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem',
    '/#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMDisassociateOpsItemRelatedItem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetAutomationExecutionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetAutomationExecution',
    '/#X-Amz-Target=AmazonSSM.GetAutomationExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetAutomationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetAutomationExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetAutomationExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetAutomationExecution'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetCalendarStateKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetCalendarState',
    '/#X-Amz-Target=AmazonSSM.GetCalendarState',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetCalendarState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetCalendarStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetCalendarState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetCalendarState'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetCommandInvocationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetCommandInvocation',
    '/#X-Amz-Target=AmazonSSM.GetCommandInvocation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetCommandInvocation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetCommandInvocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetCommandInvocation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetCommandInvocation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetConnectionStatusKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetConnectionStatus',
    '/#X-Amz-Target=AmazonSSM.GetConnectionStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetConnectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetConnectionStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetConnectionStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetConnectionStatus'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetDefaultPatchBaselineKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline',
    '/#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetDefaultPatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetDefaultPatchBaselineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance',
    '/#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetDocumentKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetDocument',
    '/#X-Amz-Target=AmazonSSM.GetDocument',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetDocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetDocument']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetDocument'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetInventoryKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetInventory',
    '/#X-Amz-Target=AmazonSSM.GetInventory',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetInventory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetInventoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventory']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetInventory'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetInventorySchemaKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetInventorySchema',
    '/#X-Amz-Target=AmazonSSM.GetInventorySchema',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetInventorySchema<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetInventorySchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetInventorySchema']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetInventorySchema'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetMaintenanceWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetMaintenanceWindow'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution',
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetMaintenanceWindowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask',
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTask<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation',
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetMaintenanceWindowTaskKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask',
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetMaintenanceWindowTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetMaintenanceWindowTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetOpsItemKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetOpsItem',
    '/#X-Amz-Target=AmazonSSM.GetOpsItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetOpsItem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetOpsItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsItem']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetOpsItem'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetOpsMetadataKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetOpsMetadata',
    '/#X-Amz-Target=AmazonSSM.GetOpsMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetOpsMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetOpsMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetOpsMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetOpsMetadata'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetOpsSummaryKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetOpsSummary',
    '/#X-Amz-Target=AmazonSSM.GetOpsSummary',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetOpsSummary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetOpsSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetOpsSummary']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetOpsSummary'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetParameterKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetParameter',
    '/#X-Amz-Target=AmazonSSM.GetParameter',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetParameter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetParameterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameter']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetParameter'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetParameterHistoryKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetParameterHistory',
    '/#X-Amz-Target=AmazonSSM.GetParameterHistory',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetParameterHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetParameterHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetParameterHistory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetParameterHistory'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetParametersKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetParameters',
    '/#X-Amz-Target=AmazonSSM.GetParameters',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetParametersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParameters']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetParameters'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetParametersByPathKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetParametersByPath',
    '/#X-Amz-Target=AmazonSSM.GetParametersByPath',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetParametersByPath<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetParametersByPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetParametersByPath']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetParametersByPath'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetPatchBaselineKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetPatchBaseline',
    '/#X-Amz-Target=AmazonSSM.GetPatchBaseline',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetPatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetPatchBaselineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaseline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetPatchBaseline'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup',
    '/#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetPatchBaselineForPatchGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetResourcePoliciesKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetResourcePolicies',
    '/#X-Amz-Target=AmazonSSM.GetResourcePolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetResourcePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetResourcePoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetResourcePolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetResourcePolicies'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMGetServiceSettingKey() {
  return [
    '#X-Amz-Target=AmazonSSM.GetServiceSetting',
    '/#X-Amz-Target=AmazonSSM.GetServiceSetting',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMGetServiceSetting<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMGetServiceSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.GetServiceSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.GetServiceSetting'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMLabelParameterVersionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.LabelParameterVersion',
    '/#X-Amz-Target=AmazonSSM.LabelParameterVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMLabelParameterVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMLabelParameterVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.LabelParameterVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.LabelParameterVersion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListAssociationVersionsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListAssociationVersions',
    '/#X-Amz-Target=AmazonSSM.ListAssociationVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListAssociationVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListAssociationVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociationVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.ListAssociationVersions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListAssociationsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListAssociations',
    '/#X-Amz-Target=AmazonSSM.ListAssociations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListAssociations'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListCommandInvocationsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListCommandInvocations',
    '/#X-Amz-Target=AmazonSSM.ListCommandInvocations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListCommandInvocations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListCommandInvocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListCommandInvocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListCommandInvocations'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListCommandsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListCommands',
    '/#X-Amz-Target=AmazonSSM.ListCommands',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListCommands<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListCommandsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListCommands']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListCommands'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListComplianceItemsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListComplianceItems',
    '/#X-Amz-Target=AmazonSSM.ListComplianceItems',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListComplianceItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListComplianceItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceItems']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListComplianceItems'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListComplianceSummariesKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListComplianceSummaries',
    '/#X-Amz-Target=AmazonSSM.ListComplianceSummaries',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListComplianceSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListComplianceSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListComplianceSummaries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.ListComplianceSummaries'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListDocumentMetadataHistoryKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
    '/#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListDocumentMetadataHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListDocumentMetadataHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListDocumentVersionsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListDocumentVersions',
    '/#X-Amz-Target=AmazonSSM.ListDocumentVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListDocumentVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListDocumentVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListDocumentVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListDocumentVersions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListDocumentsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListDocuments',
    '/#X-Amz-Target=AmazonSSM.ListDocuments',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListDocuments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListDocuments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListDocuments'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListInventoryEntriesKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListInventoryEntries',
    '/#X-Amz-Target=AmazonSSM.ListInventoryEntries',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListInventoryEntries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListInventoryEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListInventoryEntries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListInventoryEntries'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListOpsItemEventsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListOpsItemEvents',
    '/#X-Amz-Target=AmazonSSM.ListOpsItemEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListOpsItemEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListOpsItemEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListOpsItemEvents'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListOpsItemRelatedItemsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems',
    '/#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListOpsItemRelatedItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListOpsItemRelatedItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListOpsMetadataKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListOpsMetadata',
    '/#X-Amz-Target=AmazonSSM.ListOpsMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListOpsMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListOpsMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListOpsMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListOpsMetadata'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListResourceComplianceSummariesKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries',
    '/#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListResourceComplianceSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListResourceComplianceSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListResourceDataSyncKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListResourceDataSync',
    '/#X-Amz-Target=AmazonSSM.ListResourceDataSync',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListResourceDataSync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListResourceDataSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListResourceDataSync']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListResourceDataSync'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ListTagsForResource',
    '/#X-Amz-Target=AmazonSSM.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ListTagsForResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMModifyDocumentPermissionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ModifyDocumentPermission',
    '/#X-Amz-Target=AmazonSSM.ModifyDocumentPermission',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMModifyDocumentPermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMModifyDocumentPermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ModifyDocumentPermission']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.ModifyDocumentPermission'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMPutComplianceItemsKey() {
  return [
    '#X-Amz-Target=AmazonSSM.PutComplianceItems',
    '/#X-Amz-Target=AmazonSSM.PutComplianceItems',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMPutComplianceItems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMPutComplianceItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.PutComplianceItems']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.PutComplianceItems'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMPutInventoryKey() {
  return [
    '#X-Amz-Target=AmazonSSM.PutInventory',
    '/#X-Amz-Target=AmazonSSM.PutInventory',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMPutInventory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMPutInventoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutInventory']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.PutInventory'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMPutParameterKey() {
  return [
    '#X-Amz-Target=AmazonSSM.PutParameter',
    '/#X-Amz-Target=AmazonSSM.PutParameter',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMPutParameter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMPutParameterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutParameter']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.PutParameter'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMPutResourcePolicyKey() {
  return [
    '#X-Amz-Target=AmazonSSM.PutResourcePolicy',
    '/#X-Amz-Target=AmazonSSM.PutResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMPutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMPutResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.PutResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.PutResourcePolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMRegisterDefaultPatchBaselineKey() {
  return [
    '#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline',
    '/#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMRegisterDefaultPatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMRegisterDefaultPatchBaselineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupKey() {
  return [
    '#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup',
    '/#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowKey() {
  return [
    '#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowKey() {
  return [
    '#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMRemoveTagsFromResourceKey() {
  return [
    '#X-Amz-Target=AmazonSSM.RemoveTagsFromResource',
    '/#X-Amz-Target=AmazonSSM.RemoveTagsFromResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMRemoveTagsFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMRemoveTagsFromResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.RemoveTagsFromResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMResetServiceSettingKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ResetServiceSetting',
    '/#X-Amz-Target=AmazonSSM.ResetServiceSetting',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMResetServiceSetting<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMResetServiceSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.ResetServiceSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ResetServiceSetting'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMResumeSessionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.ResumeSession',
    '/#X-Amz-Target=AmazonSSM.ResumeSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMResumeSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMResumeSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.ResumeSession']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.ResumeSession'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMSendAutomationSignalKey() {
  return [
    '#X-Amz-Target=AmazonSSM.SendAutomationSignal',
    '/#X-Amz-Target=AmazonSSM.SendAutomationSignal',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMSendAutomationSignal<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMSendAutomationSignalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.SendAutomationSignal']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.SendAutomationSignal'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMSendCommandKey() {
  return [
    '#X-Amz-Target=AmazonSSM.SendCommand',
    '/#X-Amz-Target=AmazonSSM.SendCommand',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMSendCommand<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMSendCommandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.SendCommand']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.SendCommand'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMStartAssociationsOnceKey() {
  return [
    '#X-Amz-Target=AmazonSSM.StartAssociationsOnce',
    '/#X-Amz-Target=AmazonSSM.StartAssociationsOnce',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMStartAssociationsOnce<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMStartAssociationsOnceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartAssociationsOnce']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.StartAssociationsOnce'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMStartAutomationExecutionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.StartAutomationExecution',
    '/#X-Amz-Target=AmazonSSM.StartAutomationExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMStartAutomationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMStartAutomationExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartAutomationExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.StartAutomationExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMStartChangeRequestExecutionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.StartChangeRequestExecution',
    '/#X-Amz-Target=AmazonSSM.StartChangeRequestExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMStartChangeRequestExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMStartChangeRequestExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StartChangeRequestExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.StartChangeRequestExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMStartSessionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.StartSession',
    '/#X-Amz-Target=AmazonSSM.StartSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMStartSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMStartSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.StartSession']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.StartSession'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMStopAutomationExecutionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.StopAutomationExecution',
    '/#X-Amz-Target=AmazonSSM.StopAutomationExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMStopAutomationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMStopAutomationExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.StopAutomationExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.StopAutomationExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMTerminateSessionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.TerminateSession',
    '/#X-Amz-Target=AmazonSSM.TerminateSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMTerminateSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMTerminateSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.TerminateSession']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.TerminateSession'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUnlabelParameterVersionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UnlabelParameterVersion',
    '/#X-Amz-Target=AmazonSSM.UnlabelParameterVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUnlabelParameterVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUnlabelParameterVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UnlabelParameterVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.UnlabelParameterVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateAssociationKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateAssociation',
    '/#X-Amz-Target=AmazonSSM.UpdateAssociation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateAssociation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateAssociationStatusKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateAssociationStatus',
    '/#X-Amz-Target=AmazonSSM.UpdateAssociationStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateAssociationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateAssociationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateAssociationStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.UpdateAssociationStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateDocumentKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateDocument',
    '/#X-Amz-Target=AmazonSSM.UpdateDocument',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateDocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocument']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateDocument'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateDocumentDefaultVersionKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion',
    '/#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateDocumentDefaultVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateDocumentDefaultVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateDocumentMetadataKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata',
    '/#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateDocumentMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateDocumentMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow',
    '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget',
    '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateMaintenanceWindowTarget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask',
    '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateMaintenanceWindowTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateMaintenanceWindowTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateManagedInstanceRoleKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole',
    '/#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateManagedInstanceRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateManagedInstanceRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateOpsItemKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateOpsItem',
    '/#X-Amz-Target=AmazonSSM.UpdateOpsItem',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateOpsItem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateOpsItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsItem']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateOpsItem'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateOpsMetadataKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateOpsMetadata',
    '/#X-Amz-Target=AmazonSSM.UpdateOpsMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateOpsMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateOpsMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateOpsMetadata'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdatePatchBaselineKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdatePatchBaseline',
    '/#X-Amz-Target=AmazonSSM.UpdatePatchBaseline',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdatePatchBaseline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdatePatchBaselineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdatePatchBaseline'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateResourceDataSyncKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateResourceDataSync',
    '/#X-Amz-Target=AmazonSSM.UpdateResourceDataSync',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateResourceDataSync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateResourceDataSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateResourceDataSync'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonSSMUpdateServiceSettingKey() {
  return [
    '#X-Amz-Target=AmazonSSM.UpdateServiceSetting',
    '/#X-Amz-Target=AmazonSSM.UpdateServiceSetting',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonSSMUpdateServiceSetting<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonSSMUpdateServiceSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonSSM.UpdateServiceSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonSSM.UpdateServiceSetting'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
