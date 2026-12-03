import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetElasticMapReduceAddInstanceFleetKey() {
  return ['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet'] as const
}

export function getXAmzTargetElasticMapReduceAddInstanceGroupsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups'] as const
}

export function getXAmzTargetElasticMapReduceAddJobFlowStepsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps'] as const
}

export function getXAmzTargetElasticMapReduceAddTagsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.AddTags'] as const
}

export function getXAmzTargetElasticMapReduceCancelStepsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.CancelSteps'] as const
}

export function getXAmzTargetElasticMapReduceCreateSecurityConfigurationKey() {
  return ['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration'] as const
}

export function getXAmzTargetElasticMapReduceCreateStudioKey() {
  return ['#X-Amz-Target=ElasticMapReduce.CreateStudio'] as const
}

export function getXAmzTargetElasticMapReduceCreateStudioSessionMappingKey() {
  return ['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping'] as const
}

export function getXAmzTargetElasticMapReduceDeleteSecurityConfigurationKey() {
  return ['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration'] as const
}

export function getXAmzTargetElasticMapReduceDeleteStudioKey() {
  return ['#X-Amz-Target=ElasticMapReduce.DeleteStudio'] as const
}

export function getXAmzTargetElasticMapReduceDeleteStudioSessionMappingKey() {
  return ['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping'] as const
}

export function getXAmzTargetElasticMapReduceDescribeClusterKey() {
  return ['#X-Amz-Target=ElasticMapReduce.DescribeCluster'] as const
}

export function getXAmzTargetElasticMapReduceDescribeJobFlowsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows'] as const
}

export function getXAmzTargetElasticMapReduceDescribeNotebookExecutionKey() {
  return ['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution'] as const
}

export function getXAmzTargetElasticMapReduceDescribeReleaseLabelKey() {
  return ['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel'] as const
}

export function getXAmzTargetElasticMapReduceDescribeSecurityConfigurationKey() {
  return ['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration'] as const
}

export function getXAmzTargetElasticMapReduceDescribeStepKey() {
  return ['#X-Amz-Target=ElasticMapReduce.DescribeStep'] as const
}

export function getXAmzTargetElasticMapReduceDescribeStudioKey() {
  return ['#X-Amz-Target=ElasticMapReduce.DescribeStudio'] as const
}

export function getXAmzTargetElasticMapReduceGetAutoTerminationPolicyKey() {
  return ['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy'] as const
}

export function getXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationKey() {
  return ['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration'] as const
}

export function getXAmzTargetElasticMapReduceGetClusterSessionCredentialsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials'] as const
}

export function getXAmzTargetElasticMapReduceGetManagedScalingPolicyKey() {
  return ['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy'] as const
}

export function getXAmzTargetElasticMapReduceGetStudioSessionMappingKey() {
  return ['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping'] as const
}

export function getXAmzTargetElasticMapReduceListBootstrapActionsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions'] as const
}

export function getXAmzTargetElasticMapReduceListClustersKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListClusters'] as const
}

export function getXAmzTargetElasticMapReduceListInstanceFleetsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets'] as const
}

export function getXAmzTargetElasticMapReduceListInstanceGroupsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups'] as const
}

export function getXAmzTargetElasticMapReduceListInstancesKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListInstances'] as const
}

export function getXAmzTargetElasticMapReduceListNotebookExecutionsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions'] as const
}

export function getXAmzTargetElasticMapReduceListReleaseLabelsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels'] as const
}

export function getXAmzTargetElasticMapReduceListSecurityConfigurationsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations'] as const
}

export function getXAmzTargetElasticMapReduceListStepsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListSteps'] as const
}

export function getXAmzTargetElasticMapReduceListStudioSessionMappingsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings'] as const
}

export function getXAmzTargetElasticMapReduceListStudiosKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ListStudios'] as const
}

export function getXAmzTargetElasticMapReduceModifyClusterKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ModifyCluster'] as const
}

export function getXAmzTargetElasticMapReduceModifyInstanceFleetKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet'] as const
}

export function getXAmzTargetElasticMapReduceModifyInstanceGroupsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups'] as const
}

export function getXAmzTargetElasticMapReducePutAutoScalingPolicyKey() {
  return ['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy'] as const
}

export function getXAmzTargetElasticMapReducePutAutoTerminationPolicyKey() {
  return ['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy'] as const
}

export function getXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationKey() {
  return ['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration'] as const
}

export function getXAmzTargetElasticMapReducePutManagedScalingPolicyKey() {
  return ['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy'] as const
}

export function getXAmzTargetElasticMapReduceRemoveAutoScalingPolicyKey() {
  return ['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy'] as const
}

export function getXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyKey() {
  return ['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy'] as const
}

export function getXAmzTargetElasticMapReduceRemoveManagedScalingPolicyKey() {
  return ['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy'] as const
}

export function getXAmzTargetElasticMapReduceRemoveTagsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.RemoveTags'] as const
}

export function getXAmzTargetElasticMapReduceRunJobFlowKey() {
  return ['#X-Amz-Target=ElasticMapReduce.RunJobFlow'] as const
}

export function getXAmzTargetElasticMapReduceSetTerminationProtectionKey() {
  return ['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection'] as const
}

export function getXAmzTargetElasticMapReduceSetVisibleToAllUsersKey() {
  return ['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers'] as const
}

export function getXAmzTargetElasticMapReduceStartNotebookExecutionKey() {
  return ['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution'] as const
}

export function getXAmzTargetElasticMapReduceStopNotebookExecutionKey() {
  return ['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution'] as const
}

export function getXAmzTargetElasticMapReduceTerminateJobFlowsKey() {
  return ['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows'] as const
}

export function getXAmzTargetElasticMapReduceUpdateStudioKey() {
  return ['#X-Amz-Target=ElasticMapReduce.UpdateStudio'] as const
}

export function getXAmzTargetElasticMapReduceUpdateStudioSessionMappingKey() {
  return ['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping'] as const
}

export function getPostXAmzTargetElasticMapReduceAddInstanceFleetKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.AddInstanceFleet',
    '/#X-Amz-Target=ElasticMapReduce.AddInstanceFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceAddInstanceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceAddInstanceFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.AddInstanceFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceAddInstanceGroupsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.AddInstanceGroups',
    '/#X-Amz-Target=ElasticMapReduce.AddInstanceGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceAddInstanceGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceAddInstanceGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.AddInstanceGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceAddJobFlowStepsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps',
    '/#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceAddJobFlowSteps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceAddJobFlowStepsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps'].post(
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

export function getPostXAmzTargetElasticMapReduceAddTagsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.AddTags',
    '/#X-Amz-Target=ElasticMapReduce.AddTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceAddTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceAddTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.AddTags'].post(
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

export function getPostXAmzTargetElasticMapReduceCancelStepsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.CancelSteps',
    '/#X-Amz-Target=ElasticMapReduce.CancelSteps',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceCancelSteps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceCancelStepsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.CancelSteps'].post(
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

export function getPostXAmzTargetElasticMapReduceCreateSecurityConfigurationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration',
    '/#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceCreateSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceCreateSecurityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceCreateStudioKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.CreateStudio',
    '/#X-Amz-Target=ElasticMapReduce.CreateStudio',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceCreateStudio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceCreateStudioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.CreateStudio'].post(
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

export function getPostXAmzTargetElasticMapReduceCreateStudioSessionMappingKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping',
    '/#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceCreateStudioSessionMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceCreateStudioSessionMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceDeleteSecurityConfigurationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration',
    '/#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceDeleteSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceDeleteSecurityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceDeleteStudioKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DeleteStudio',
    '/#X-Amz-Target=ElasticMapReduce.DeleteStudio',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceDeleteStudio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceDeleteStudioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.DeleteStudio'].post(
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

export function getPostXAmzTargetElasticMapReduceDeleteStudioSessionMappingKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping',
    '/#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceDeleteStudioSessionMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceDeleteStudioSessionMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceDescribeClusterKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeCluster',
    '/#X-Amz-Target=ElasticMapReduce.DescribeCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceDescribeCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceDescribeClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.DescribeCluster'].post(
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

export function getPostXAmzTargetElasticMapReduceDescribeJobFlowsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeJobFlows',
    '/#X-Amz-Target=ElasticMapReduce.DescribeJobFlows',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceDescribeJobFlows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceDescribeJobFlowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.DescribeJobFlows'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceDescribeNotebookExecutionKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution',
    '/#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceDescribeNotebookExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceDescribeNotebookExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceDescribeReleaseLabelKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel',
    '/#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceDescribeReleaseLabel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceDescribeReleaseLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceDescribeSecurityConfigurationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration',
    '/#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceDescribeSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceDescribeSecurityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceDescribeStepKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeStep',
    '/#X-Amz-Target=ElasticMapReduce.DescribeStep',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceDescribeStep<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceDescribeStepKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.DescribeStep'].post(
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

export function getPostXAmzTargetElasticMapReduceDescribeStudioKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeStudio',
    '/#X-Amz-Target=ElasticMapReduce.DescribeStudio',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceDescribeStudio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceDescribeStudioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.DescribeStudio'].post(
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

export function getPostXAmzTargetElasticMapReduceGetAutoTerminationPolicyKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy',
    '/#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceGetAutoTerminationPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceGetAutoTerminationPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration',
    '/#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceGetBlockPublicAccessConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceGetClusterSessionCredentialsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials',
    '/#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceGetClusterSessionCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceGetClusterSessionCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceGetManagedScalingPolicyKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy',
    '/#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceGetManagedScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceGetManagedScalingPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceGetStudioSessionMappingKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping',
    '/#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceGetStudioSessionMapping<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceGetStudioSessionMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceListBootstrapActionsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
    '/#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListBootstrapActions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListBootstrapActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.ListBootstrapActions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceListClustersKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListClusters',
    '/#X-Amz-Target=ElasticMapReduce.ListClusters',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListClusters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ListClusters'].post(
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

export function getPostXAmzTargetElasticMapReduceListInstanceFleetsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListInstanceFleets',
    '/#X-Amz-Target=ElasticMapReduce.ListInstanceFleets',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListInstanceFleets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListInstanceFleetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.ListInstanceFleets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceListInstanceGroupsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
    '/#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListInstanceGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListInstanceGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.ListInstanceGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceListInstancesKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListInstances',
    '/#X-Amz-Target=ElasticMapReduce.ListInstances',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ListInstances'].post(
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

export function getPostXAmzTargetElasticMapReduceListNotebookExecutionsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions',
    '/#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListNotebookExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListNotebookExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceListReleaseLabelsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListReleaseLabels',
    '/#X-Amz-Target=ElasticMapReduce.ListReleaseLabels',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListReleaseLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListReleaseLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.ListReleaseLabels'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceListSecurityConfigurationsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations',
    '/#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListSecurityConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListSecurityConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceListStepsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListSteps',
    '/#X-Amz-Target=ElasticMapReduce.ListSteps',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListSteps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListStepsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ListSteps'].post(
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

export function getPostXAmzTargetElasticMapReduceListStudioSessionMappingsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings',
    '/#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListStudioSessionMappings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListStudioSessionMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceListStudiosKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListStudios',
    '/#X-Amz-Target=ElasticMapReduce.ListStudios',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceListStudios<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceListStudiosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ListStudios'].post(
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

export function getPostXAmzTargetElasticMapReduceModifyClusterKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ModifyCluster',
    '/#X-Amz-Target=ElasticMapReduce.ModifyCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceModifyCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceModifyClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ModifyCluster'].post(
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

export function getPostXAmzTargetElasticMapReduceModifyInstanceFleetKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet',
    '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceModifyInstanceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceModifyInstanceFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceModifyInstanceGroupsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups',
    '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceModifyInstanceGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceModifyInstanceGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReducePutAutoScalingPolicyKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy',
    '/#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReducePutAutoScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReducePutAutoScalingPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReducePutAutoTerminationPolicyKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy',
    '/#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReducePutAutoTerminationPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReducePutAutoTerminationPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration',
    '/#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReducePutBlockPublicAccessConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReducePutManagedScalingPolicyKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy',
    '/#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReducePutManagedScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReducePutManagedScalingPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceRemoveAutoScalingPolicyKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy',
    '/#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceRemoveAutoScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceRemoveAutoScalingPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy',
    '/#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceRemoveAutoTerminationPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceRemoveManagedScalingPolicyKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy',
    '/#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceRemoveManagedScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceRemoveManagedScalingPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceRemoveTagsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.RemoveTags',
    '/#X-Amz-Target=ElasticMapReduce.RemoveTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceRemoveTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceRemoveTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>[1]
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.RemoveTags'].post(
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

export function getPostXAmzTargetElasticMapReduceRunJobFlowKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.RunJobFlow',
    '/#X-Amz-Target=ElasticMapReduce.RunJobFlow',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceRunJobFlow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceRunJobFlowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>[1]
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.RunJobFlow'].post(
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

export function getPostXAmzTargetElasticMapReduceSetTerminationProtectionKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.SetTerminationProtection',
    '/#X-Amz-Target=ElasticMapReduce.SetTerminationProtection',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceSetTerminationProtection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceSetTerminationProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.SetTerminationProtection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceSetVisibleToAllUsersKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers',
    '/#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceSetVisibleToAllUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceSetVisibleToAllUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceStartNotebookExecutionKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.StartNotebookExecution',
    '/#X-Amz-Target=ElasticMapReduce.StartNotebookExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceStartNotebookExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceStartNotebookExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.StartNotebookExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceStopNotebookExecutionKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.StopNotebookExecution',
    '/#X-Amz-Target=ElasticMapReduce.StopNotebookExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceStopNotebookExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceStopNotebookExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.StopNotebookExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceTerminateJobFlowsKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.TerminateJobFlows',
    '/#X-Amz-Target=ElasticMapReduce.TerminateJobFlows',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceTerminateJobFlows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceTerminateJobFlowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.TerminateJobFlows'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetElasticMapReduceUpdateStudioKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.UpdateStudio',
    '/#X-Amz-Target=ElasticMapReduce.UpdateStudio',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceUpdateStudio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceUpdateStudioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.UpdateStudio'].post(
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

export function getPostXAmzTargetElasticMapReduceUpdateStudioSessionMappingKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping',
    '/#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping',
    'POST',
  ] as const
}

export function usePostXAmzTargetElasticMapReduceUpdateStudioSessionMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetElasticMapReduceUpdateStudioSessionMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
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
              (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
