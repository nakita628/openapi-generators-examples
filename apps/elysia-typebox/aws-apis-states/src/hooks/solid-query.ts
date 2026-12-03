import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSStepFunctionsCreateActivityKey() {
  return ['#X-Amz-Target=AWSStepFunctions.CreateActivity'] as const
}

export function getXAmzTargetAWSStepFunctionsCreateStateMachineKey() {
  return ['#X-Amz-Target=AWSStepFunctions.CreateStateMachine'] as const
}

export function getXAmzTargetAWSStepFunctionsCreateStateMachineAliasKey() {
  return ['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias'] as const
}

export function getXAmzTargetAWSStepFunctionsDeleteActivityKey() {
  return ['#X-Amz-Target=AWSStepFunctions.DeleteActivity'] as const
}

export function getXAmzTargetAWSStepFunctionsDeleteStateMachineKey() {
  return ['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine'] as const
}

export function getXAmzTargetAWSStepFunctionsDeleteStateMachineAliasKey() {
  return ['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias'] as const
}

export function getXAmzTargetAWSStepFunctionsDeleteStateMachineVersionKey() {
  return ['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion'] as const
}

export function getXAmzTargetAWSStepFunctionsDescribeActivityKey() {
  return ['#X-Amz-Target=AWSStepFunctions.DescribeActivity'] as const
}

export function getXAmzTargetAWSStepFunctionsDescribeExecutionKey() {
  return ['#X-Amz-Target=AWSStepFunctions.DescribeExecution'] as const
}

export function getXAmzTargetAWSStepFunctionsDescribeMapRunKey() {
  return ['#X-Amz-Target=AWSStepFunctions.DescribeMapRun'] as const
}

export function getXAmzTargetAWSStepFunctionsDescribeStateMachineKey() {
  return ['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine'] as const
}

export function getXAmzTargetAWSStepFunctionsDescribeStateMachineAliasKey() {
  return ['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias'] as const
}

export function getXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionKey() {
  return ['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution'] as const
}

export function getXAmzTargetAWSStepFunctionsGetActivityTaskKey() {
  return ['#X-Amz-Target=AWSStepFunctions.GetActivityTask'] as const
}

export function getXAmzTargetAWSStepFunctionsGetExecutionHistoryKey() {
  return ['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory'] as const
}

export function getXAmzTargetAWSStepFunctionsListActivitiesKey() {
  return ['#X-Amz-Target=AWSStepFunctions.ListActivities'] as const
}

export function getXAmzTargetAWSStepFunctionsListExecutionsKey() {
  return ['#X-Amz-Target=AWSStepFunctions.ListExecutions'] as const
}

export function getXAmzTargetAWSStepFunctionsListMapRunsKey() {
  return ['#X-Amz-Target=AWSStepFunctions.ListMapRuns'] as const
}

export function getXAmzTargetAWSStepFunctionsListStateMachineAliasesKey() {
  return ['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases'] as const
}

export function getXAmzTargetAWSStepFunctionsListStateMachineVersionsKey() {
  return ['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions'] as const
}

export function getXAmzTargetAWSStepFunctionsListStateMachinesKey() {
  return ['#X-Amz-Target=AWSStepFunctions.ListStateMachines'] as const
}

export function getXAmzTargetAWSStepFunctionsListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSStepFunctions.ListTagsForResource'] as const
}

export function getXAmzTargetAWSStepFunctionsPublishStateMachineVersionKey() {
  return ['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion'] as const
}

export function getXAmzTargetAWSStepFunctionsSendTaskFailureKey() {
  return ['#X-Amz-Target=AWSStepFunctions.SendTaskFailure'] as const
}

export function getXAmzTargetAWSStepFunctionsSendTaskHeartbeatKey() {
  return ['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat'] as const
}

export function getXAmzTargetAWSStepFunctionsSendTaskSuccessKey() {
  return ['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess'] as const
}

export function getXAmzTargetAWSStepFunctionsStartExecutionKey() {
  return ['#X-Amz-Target=AWSStepFunctions.StartExecution'] as const
}

export function getXAmzTargetAWSStepFunctionsStartSyncExecutionKey() {
  return ['#X-Amz-Target=AWSStepFunctions.StartSyncExecution'] as const
}

export function getXAmzTargetAWSStepFunctionsStopExecutionKey() {
  return ['#X-Amz-Target=AWSStepFunctions.StopExecution'] as const
}

export function getXAmzTargetAWSStepFunctionsTagResourceKey() {
  return ['#X-Amz-Target=AWSStepFunctions.TagResource'] as const
}

export function getXAmzTargetAWSStepFunctionsUntagResourceKey() {
  return ['#X-Amz-Target=AWSStepFunctions.UntagResource'] as const
}

export function getXAmzTargetAWSStepFunctionsUpdateMapRunKey() {
  return ['#X-Amz-Target=AWSStepFunctions.UpdateMapRun'] as const
}

export function getXAmzTargetAWSStepFunctionsUpdateStateMachineKey() {
  return ['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine'] as const
}

export function getXAmzTargetAWSStepFunctionsUpdateStateMachineAliasKey() {
  return ['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias'] as const
}

export function getPostXAmzTargetAWSStepFunctionsCreateActivityMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.CreateActivity',
    '/#X-Amz-Target=AWSStepFunctions.CreateActivity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsCreateActivityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsCreateActivityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.CreateActivity'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsCreateActivity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsCreateActivityMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsCreateStateMachineMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.CreateStateMachine',
    '/#X-Amz-Target=AWSStepFunctions.CreateStateMachine',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsCreateStateMachineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsCreateStateMachineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.CreateStateMachine'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsCreateStateMachine<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsCreateStateMachineMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsCreateStateMachineAliasMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias',
    '/#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsCreateStateMachineAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsCreateStateMachineAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsCreateStateMachineAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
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
      getPostXAmzTargetAWSStepFunctionsCreateStateMachineAliasMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsDeleteActivityMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DeleteActivity',
    '/#X-Amz-Target=AWSStepFunctions.DeleteActivity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsDeleteActivityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsDeleteActivityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.DeleteActivity'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsDeleteActivity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsDeleteActivityMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsDeleteStateMachineMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DeleteStateMachine',
    '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachine',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsDeleteStateMachineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsDeleteStateMachineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.DeleteStateMachine'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsDeleteStateMachine<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsDeleteStateMachineMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsDeleteStateMachineAliasMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias',
    '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsDeleteStateMachineAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsDeleteStateMachineAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsDeleteStateMachineAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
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
      getPostXAmzTargetAWSStepFunctionsDeleteStateMachineAliasMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsDeleteStateMachineVersionMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion',
    '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsDeleteStateMachineVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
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
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsDeleteStateMachineVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsDeleteStateMachineVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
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
      getPostXAmzTargetAWSStepFunctionsDeleteStateMachineVersionMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsDescribeActivityMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeActivity',
    '/#X-Amz-Target=AWSStepFunctions.DescribeActivity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsDescribeActivityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsDescribeActivityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.DescribeActivity'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsDescribeActivity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsDescribeActivityMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsDescribeExecutionMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeExecution',
    '/#X-Amz-Target=AWSStepFunctions.DescribeExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsDescribeExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsDescribeExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.DescribeExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsDescribeExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsDescribeExecutionMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsDescribeMapRunMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeMapRun',
    '/#X-Amz-Target=AWSStepFunctions.DescribeMapRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsDescribeMapRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsDescribeMapRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.DescribeMapRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsDescribeMapRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsDescribeMapRunMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsDescribeStateMachineMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeStateMachine',
    '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachine',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsDescribeStateMachineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsDescribeStateMachineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.DescribeStateMachine'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsDescribeStateMachine<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsDescribeStateMachineMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsDescribeStateMachineAliasMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias',
    '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsDescribeStateMachineAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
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
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsDescribeStateMachineAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsDescribeStateMachineAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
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
      getPostXAmzTargetAWSStepFunctionsDescribeStateMachineAliasMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution',
    '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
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
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsDescribeStateMachineForExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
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
      getPostXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsGetActivityTaskMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.GetActivityTask',
    '/#X-Amz-Target=AWSStepFunctions.GetActivityTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsGetActivityTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsGetActivityTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.GetActivityTask'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsGetActivityTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsGetActivityTaskMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsGetExecutionHistoryMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.GetExecutionHistory',
    '/#X-Amz-Target=AWSStepFunctions.GetExecutionHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsGetExecutionHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsGetExecutionHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.GetExecutionHistory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsGetExecutionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsGetExecutionHistoryMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsListActivitiesMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListActivities',
    '/#X-Amz-Target=AWSStepFunctions.ListActivities',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsListActivitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsListActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.ListActivities'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsListActivities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsListActivitiesMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsListExecutionsMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListExecutions',
    '/#X-Amz-Target=AWSStepFunctions.ListExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsListExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsListExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.ListExecutions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsListExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsListExecutionsMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsListMapRunsMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListMapRuns',
    '/#X-Amz-Target=AWSStepFunctions.ListMapRuns',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsListMapRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsListMapRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.ListMapRuns'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsListMapRuns<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsListMapRunsMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsListStateMachineAliasesMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases',
    '/#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsListStateMachineAliasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsListStateMachineAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsListStateMachineAliases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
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
      getPostXAmzTargetAWSStepFunctionsListStateMachineAliasesMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsListStateMachineVersionsMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions',
    '/#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsListStateMachineVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsListStateMachineVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsListStateMachineVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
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
      getPostXAmzTargetAWSStepFunctionsListStateMachineVersionsMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsListStateMachinesMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListStateMachines',
    '/#X-Amz-Target=AWSStepFunctions.ListStateMachines',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsListStateMachinesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsListStateMachinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.ListStateMachines'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsListStateMachines<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsListStateMachinesMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListTagsForResource',
    '/#X-Amz-Target=AWSStepFunctions.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsPublishStateMachineVersionMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion',
    '/#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsPublishStateMachineVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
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
          (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsPublishStateMachineVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsPublishStateMachineVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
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
      getPostXAmzTargetAWSStepFunctionsPublishStateMachineVersionMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsSendTaskFailureMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.SendTaskFailure',
    '/#X-Amz-Target=AWSStepFunctions.SendTaskFailure',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsSendTaskFailureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsSendTaskFailureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.SendTaskFailure'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsSendTaskFailure<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsSendTaskFailureMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsSendTaskHeartbeatMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat',
    '/#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsSendTaskHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsSendTaskHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsSendTaskHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsSendTaskHeartbeatMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsSendTaskSuccessMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.SendTaskSuccess',
    '/#X-Amz-Target=AWSStepFunctions.SendTaskSuccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsSendTaskSuccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsSendTaskSuccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsSendTaskSuccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsSendTaskSuccessMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsStartExecutionMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.StartExecution',
    '/#X-Amz-Target=AWSStepFunctions.StartExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsStartExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsStartExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.StartExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsStartExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsStartExecutionMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsStartSyncExecutionMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.StartSyncExecution',
    '/#X-Amz-Target=AWSStepFunctions.StartSyncExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsStartSyncExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsStartSyncExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.StartSyncExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsStartSyncExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsStartSyncExecutionMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsStopExecutionMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.StopExecution',
    '/#X-Amz-Target=AWSStepFunctions.StopExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsStopExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsStopExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.StopExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsStopExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsStopExecutionMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.TagResource',
    '/#X-Amz-Target=AWSStepFunctions.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsTagResourceMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.UntagResource',
    '/#X-Amz-Target=AWSStepFunctions.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsUntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsUpdateMapRunMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.UpdateMapRun',
    '/#X-Amz-Target=AWSStepFunctions.UpdateMapRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsUpdateMapRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsUpdateMapRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.UpdateMapRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsUpdateMapRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsUpdateMapRunMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsUpdateStateMachineMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.UpdateStateMachine',
    '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachine',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsUpdateStateMachineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsUpdateStateMachineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.UpdateStateMachine'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsUpdateStateMachine<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSStepFunctionsUpdateStateMachineMutationOptions<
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

export function getPostXAmzTargetAWSStepFunctionsUpdateStateMachineAliasMutationKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias',
    '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSStepFunctionsUpdateStateMachineAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSStepFunctionsUpdateStateMachineAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSStepFunctionsUpdateStateMachineAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']>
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
                (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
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
      getPostXAmzTargetAWSStepFunctionsUpdateStateMachineAliasMutationOptions<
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
