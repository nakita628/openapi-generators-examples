import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetElasticMapReduceAddInstanceFleetMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.AddInstanceFleet',
    '/#X-Amz-Target=ElasticMapReduce.AddInstanceFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceAddInstanceFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceAddInstanceFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceAddInstanceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceFleet']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceAddInstanceFleetMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceAddInstanceGroupsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.AddInstanceGroups',
    '/#X-Amz-Target=ElasticMapReduce.AddInstanceGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceAddInstanceGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceAddInstanceGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceAddInstanceGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddInstanceGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceAddInstanceGroupsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceAddJobFlowStepsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps',
    '/#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceAddJobFlowStepsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceAddJobFlowStepsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceAddJobFlowSteps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceAddJobFlowStepsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceAddTagsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.AddTags',
    '/#X-Amz-Target=ElasticMapReduce.AddTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceAddTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceAddTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.AddTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceAddTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.AddTags']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceAddTagsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceCancelStepsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.CancelSteps',
    '/#X-Amz-Target=ElasticMapReduce.CancelSteps',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceCancelStepsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceCancelStepsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.CancelSteps'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceCancelSteps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CancelSteps']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceCancelStepsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceCreateSecurityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration',
    '/#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceCreateSecurityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceCreateSecurityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceCreateSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration']['post']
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
      getPostXAmzTargetElasticMapReduceCreateSecurityConfigurationMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceCreateStudioMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.CreateStudio',
    '/#X-Amz-Target=ElasticMapReduce.CreateStudio',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceCreateStudioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceCreateStudioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.CreateStudio'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceCreateStudio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudio']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceCreateStudioMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceCreateStudioSessionMappingMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping',
    '/#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceCreateStudioSessionMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceCreateStudioSessionMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceCreateStudioSessionMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping']['post']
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
      getPostXAmzTargetElasticMapReduceCreateStudioSessionMappingMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceDeleteSecurityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration',
    '/#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceDeleteSecurityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceDeleteSecurityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceDeleteSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration']['post']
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
      getPostXAmzTargetElasticMapReduceDeleteSecurityConfigurationMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceDeleteStudioMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DeleteStudio',
    '/#X-Amz-Target=ElasticMapReduce.DeleteStudio',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceDeleteStudioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceDeleteStudioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.DeleteStudio'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceDeleteStudio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudio']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceDeleteStudioMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceDeleteStudioSessionMappingMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping',
    '/#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceDeleteStudioSessionMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceDeleteStudioSessionMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceDeleteStudioSessionMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping']['post']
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
      getPostXAmzTargetElasticMapReduceDeleteStudioSessionMappingMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceDescribeClusterMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeCluster',
    '/#X-Amz-Target=ElasticMapReduce.DescribeCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceDescribeClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceDescribeClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.DescribeCluster'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceDescribeCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceDescribeClusterMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceDescribeJobFlowsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeJobFlows',
    '/#X-Amz-Target=ElasticMapReduce.DescribeJobFlows',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceDescribeJobFlowsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceDescribeJobFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceDescribeJobFlows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeJobFlows']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceDescribeJobFlowsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceDescribeNotebookExecutionMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution',
    '/#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceDescribeNotebookExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceDescribeNotebookExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceDescribeNotebookExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution']['post']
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
      getPostXAmzTargetElasticMapReduceDescribeNotebookExecutionMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceDescribeReleaseLabelMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel',
    '/#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceDescribeReleaseLabelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceDescribeReleaseLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceDescribeReleaseLabel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceDescribeReleaseLabelMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceDescribeSecurityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration',
    '/#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceDescribeSecurityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceDescribeSecurityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceDescribeSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration']['post']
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
      getPostXAmzTargetElasticMapReduceDescribeSecurityConfigurationMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceDescribeStepMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeStep',
    '/#X-Amz-Target=ElasticMapReduce.DescribeStep',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceDescribeStepMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceDescribeStepMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.DescribeStep'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceDescribeStep<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStep']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceDescribeStepMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceDescribeStudioMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.DescribeStudio',
    '/#X-Amz-Target=ElasticMapReduce.DescribeStudio',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceDescribeStudioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceDescribeStudioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.DescribeStudio'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceDescribeStudio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.DescribeStudio']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceDescribeStudioMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceGetAutoTerminationPolicyMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy',
    '/#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceGetAutoTerminationPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceGetAutoTerminationPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceGetAutoTerminationPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy']['post']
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
      getPostXAmzTargetElasticMapReduceGetAutoTerminationPolicyMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration',
    '/#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceGetBlockPublicAccessConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration']['post']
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
      getPostXAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceGetClusterSessionCredentialsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials',
    '/#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceGetClusterSessionCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceGetClusterSessionCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceGetClusterSessionCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials']['post']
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
      getPostXAmzTargetElasticMapReduceGetClusterSessionCredentialsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceGetManagedScalingPolicyMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy',
    '/#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceGetManagedScalingPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceGetManagedScalingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceGetManagedScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy']['post']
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
      getPostXAmzTargetElasticMapReduceGetManagedScalingPolicyMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceGetStudioSessionMappingMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping',
    '/#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceGetStudioSessionMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceGetStudioSessionMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceGetStudioSessionMapping<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping']['post']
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
      getPostXAmzTargetElasticMapReduceGetStudioSessionMappingMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListBootstrapActionsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
    '/#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListBootstrapActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListBootstrapActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.ListBootstrapActions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListBootstrapActions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListBootstrapActions']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceListBootstrapActionsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListClustersMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListClusters',
    '/#X-Amz-Target=ElasticMapReduce.ListClusters',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListClustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ListClusters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListClusters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListClusters']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceListClustersMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListInstanceFleetsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListInstanceFleets',
    '/#X-Amz-Target=ElasticMapReduce.ListInstanceFleets',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListInstanceFleetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListInstanceFleetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.ListInstanceFleets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListInstanceFleets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceFleets']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceListInstanceFleetsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListInstanceGroupsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
    '/#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListInstanceGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListInstanceGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.ListInstanceGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListInstanceGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstanceGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceListInstanceGroupsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListInstancesMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListInstances',
    '/#X-Amz-Target=ElasticMapReduce.ListInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ListInstances'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListInstances']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceListInstancesMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListNotebookExecutionsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions',
    '/#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListNotebookExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListNotebookExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListNotebookExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceListNotebookExecutionsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListReleaseLabelsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListReleaseLabels',
    '/#X-Amz-Target=ElasticMapReduce.ListReleaseLabels',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListReleaseLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListReleaseLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListReleaseLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListReleaseLabels']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceListReleaseLabelsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListSecurityConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations',
    '/#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListSecurityConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListSecurityConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListSecurityConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations']['post']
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
      getPostXAmzTargetElasticMapReduceListSecurityConfigurationsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListStepsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListSteps',
    '/#X-Amz-Target=ElasticMapReduce.ListSteps',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListStepsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListStepsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ListSteps'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListSteps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListSteps']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceListStepsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListStudioSessionMappingsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings',
    '/#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListStudioSessionMappingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListStudioSessionMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListStudioSessionMappings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings']['post']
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
      getPostXAmzTargetElasticMapReduceListStudioSessionMappingsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceListStudiosMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ListStudios',
    '/#X-Amz-Target=ElasticMapReduce.ListStudios',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceListStudiosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceListStudiosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ListStudios'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceListStudios<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ListStudios']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceListStudiosMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceModifyClusterMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ModifyCluster',
    '/#X-Amz-Target=ElasticMapReduce.ModifyCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceModifyClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceModifyClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.ModifyCluster'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceModifyCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceModifyClusterMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceModifyInstanceFleetMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet',
    '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceModifyInstanceFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceModifyInstanceFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceModifyInstanceFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceModifyInstanceFleetMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceModifyInstanceGroupsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups',
    '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceModifyInstanceGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceModifyInstanceGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceModifyInstanceGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceModifyInstanceGroupsMutationOptions<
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

export function getPostXAmzTargetElasticMapReducePutAutoScalingPolicyMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy',
    '/#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReducePutAutoScalingPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReducePutAutoScalingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReducePutAutoScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReducePutAutoScalingPolicyMutationOptions<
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

export function getPostXAmzTargetElasticMapReducePutAutoTerminationPolicyMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy',
    '/#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReducePutAutoTerminationPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReducePutAutoTerminationPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReducePutAutoTerminationPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy']['post']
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
      getPostXAmzTargetElasticMapReducePutAutoTerminationPolicyMutationOptions<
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

export function getPostXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration',
    '/#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReducePutBlockPublicAccessConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration']['post']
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
      getPostXAmzTargetElasticMapReducePutBlockPublicAccessConfigurationMutationOptions<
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

export function getPostXAmzTargetElasticMapReducePutManagedScalingPolicyMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy',
    '/#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReducePutManagedScalingPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReducePutManagedScalingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReducePutManagedScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy']['post']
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
      getPostXAmzTargetElasticMapReducePutManagedScalingPolicyMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceRemoveAutoScalingPolicyMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy',
    '/#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceRemoveAutoScalingPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceRemoveAutoScalingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceRemoveAutoScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy']['post']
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
      getPostXAmzTargetElasticMapReduceRemoveAutoScalingPolicyMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy',
    '/#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceRemoveAutoTerminationPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy']['post']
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
      getPostXAmzTargetElasticMapReduceRemoveAutoTerminationPolicyMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceRemoveManagedScalingPolicyMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy',
    '/#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceRemoveManagedScalingPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceRemoveManagedScalingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceRemoveManagedScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy']['post']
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
      getPostXAmzTargetElasticMapReduceRemoveManagedScalingPolicyMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceRemoveTagsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.RemoveTags',
    '/#X-Amz-Target=ElasticMapReduce.RemoveTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceRemoveTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceRemoveTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.RemoveTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceRemoveTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RemoveTags']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceRemoveTagsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceRunJobFlowMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.RunJobFlow',
    '/#X-Amz-Target=ElasticMapReduce.RunJobFlow',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceRunJobFlowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceRunJobFlowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.RunJobFlow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceRunJobFlow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.RunJobFlow']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceRunJobFlowMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceSetTerminationProtectionMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.SetTerminationProtection',
    '/#X-Amz-Target=ElasticMapReduce.SetTerminationProtection',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceSetTerminationProtectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceSetTerminationProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.SetTerminationProtection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceSetTerminationProtection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.SetTerminationProtection']['post']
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
      getPostXAmzTargetElasticMapReduceSetTerminationProtectionMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceSetVisibleToAllUsersMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers',
    '/#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceSetVisibleToAllUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceSetVisibleToAllUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceSetVisibleToAllUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceSetVisibleToAllUsersMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceStartNotebookExecutionMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.StartNotebookExecution',
    '/#X-Amz-Target=ElasticMapReduce.StartNotebookExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceStartNotebookExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceStartNotebookExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.StartNotebookExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceStartNotebookExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.StartNotebookExecution']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceStartNotebookExecutionMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceStopNotebookExecutionMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.StopNotebookExecution',
    '/#X-Amz-Target=ElasticMapReduce.StopNotebookExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceStopNotebookExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceStopNotebookExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.StopNotebookExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceStopNotebookExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.StopNotebookExecution']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceStopNotebookExecutionMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceTerminateJobFlowsMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.TerminateJobFlows',
    '/#X-Amz-Target=ElasticMapReduce.TerminateJobFlows',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceTerminateJobFlowsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceTerminateJobFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceTerminateJobFlows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']>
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.TerminateJobFlows']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceTerminateJobFlowsMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceUpdateStudioMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.UpdateStudio',
    '/#X-Amz-Target=ElasticMapReduce.UpdateStudio',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceUpdateStudioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceUpdateStudioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ElasticMapReduce.UpdateStudio'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceUpdateStudio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudio']['post']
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
    const mutationDefaults = getPostXAmzTargetElasticMapReduceUpdateStudioMutationOptions<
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

export function getPostXAmzTargetElasticMapReduceUpdateStudioSessionMappingMutationKey() {
  return [
    '#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping',
    '/#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping',
    'POST',
  ] as const
}

export function getPostXAmzTargetElasticMapReduceUpdateStudioSessionMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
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
          (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetElasticMapReduceUpdateStudioSessionMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetElasticMapReduceUpdateStudioSessionMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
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
                (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping']['post']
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
      getPostXAmzTargetElasticMapReduceUpdateStudioSessionMappingMutationOptions<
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
