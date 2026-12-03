import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSStepFunctionsCreateActivityKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.CreateActivity',
    '/#X-Amz-Target=AWSStepFunctions.CreateActivity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsCreateActivity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsCreateActivityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateActivity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.CreateActivity'].post(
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

export function getPostXAmzTargetAWSStepFunctionsCreateStateMachineKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.CreateStateMachine',
    '/#X-Amz-Target=AWSStepFunctions.CreateStateMachine',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsCreateStateMachine<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsCreateStateMachineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachine']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.CreateStateMachine'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsCreateStateMachineAliasKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias',
    '/#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsCreateStateMachineAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsCreateStateMachineAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.CreateStateMachineAlias'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsDeleteActivityKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DeleteActivity',
    '/#X-Amz-Target=AWSStepFunctions.DeleteActivity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsDeleteActivity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsDeleteActivityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteActivity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.DeleteActivity'].post(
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

export function getPostXAmzTargetAWSStepFunctionsDeleteStateMachineKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DeleteStateMachine',
    '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachine',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsDeleteStateMachine<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsDeleteStateMachineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachine']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.DeleteStateMachine'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsDeleteStateMachineAliasKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias',
    '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsDeleteStateMachineAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsDeleteStateMachineAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsDeleteStateMachineVersionKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion',
    '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsDeleteStateMachineVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsDeleteStateMachineVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.DeleteStateMachineVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsDescribeActivityKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeActivity',
    '/#X-Amz-Target=AWSStepFunctions.DescribeActivity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsDescribeActivity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsDescribeActivityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeActivity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.DescribeActivity'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsDescribeExecutionKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeExecution',
    '/#X-Amz-Target=AWSStepFunctions.DescribeExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsDescribeExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsDescribeExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.DescribeExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsDescribeMapRunKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeMapRun',
    '/#X-Amz-Target=AWSStepFunctions.DescribeMapRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsDescribeMapRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsDescribeMapRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeMapRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.DescribeMapRun'].post(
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

export function getPostXAmzTargetAWSStepFunctionsDescribeStateMachineKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeStateMachine',
    '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachine',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsDescribeStateMachine<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsDescribeStateMachineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachine']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.DescribeStateMachine'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsDescribeStateMachineAliasKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias',
    '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsDescribeStateMachineAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsDescribeStateMachineAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.DescribeStateMachineAlias'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution',
    '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsDescribeStateMachineForExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsGetActivityTaskKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.GetActivityTask',
    '/#X-Amz-Target=AWSStepFunctions.GetActivityTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsGetActivityTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsGetActivityTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.GetActivityTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.GetActivityTask'].post(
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

export function getPostXAmzTargetAWSStepFunctionsGetExecutionHistoryKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.GetExecutionHistory',
    '/#X-Amz-Target=AWSStepFunctions.GetExecutionHistory',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsGetExecutionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsGetExecutionHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.GetExecutionHistory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.GetExecutionHistory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsListActivitiesKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListActivities',
    '/#X-Amz-Target=AWSStepFunctions.ListActivities',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsListActivities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsListActivitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListActivities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.ListActivities'].post(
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

export function getPostXAmzTargetAWSStepFunctionsListExecutionsKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListExecutions',
    '/#X-Amz-Target=AWSStepFunctions.ListExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsListExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsListExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.ListExecutions'].post(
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

export function getPostXAmzTargetAWSStepFunctionsListMapRunsKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListMapRuns',
    '/#X-Amz-Target=AWSStepFunctions.ListMapRuns',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsListMapRuns<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsListMapRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListMapRuns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.ListMapRuns'].post(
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

export function getPostXAmzTargetAWSStepFunctionsListStateMachineAliasesKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases',
    '/#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsListStateMachineAliases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsListStateMachineAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.ListStateMachineAliases'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsListStateMachineVersionsKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions',
    '/#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsListStateMachineVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsListStateMachineVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.ListStateMachineVersions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsListStateMachinesKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListStateMachines',
    '/#X-Amz-Target=AWSStepFunctions.ListStateMachines',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsListStateMachines<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsListStateMachinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListStateMachines']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.ListStateMachines'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.ListTagsForResource',
    '/#X-Amz-Target=AWSStepFunctions.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsPublishStateMachineVersionKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion',
    '/#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsPublishStateMachineVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsPublishStateMachineVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsSendTaskFailureKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.SendTaskFailure',
    '/#X-Amz-Target=AWSStepFunctions.SendTaskFailure',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsSendTaskFailure<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsSendTaskFailureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskFailure']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.SendTaskFailure'].post(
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

export function getPostXAmzTargetAWSStepFunctionsSendTaskHeartbeatKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat',
    '/#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsSendTaskHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsSendTaskHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsSendTaskSuccessKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.SendTaskSuccess',
    '/#X-Amz-Target=AWSStepFunctions.SendTaskSuccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsSendTaskSuccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsSendTaskSuccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.SendTaskSuccess'].post(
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

export function getPostXAmzTargetAWSStepFunctionsStartExecutionKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.StartExecution',
    '/#X-Amz-Target=AWSStepFunctions.StartExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsStartExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsStartExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StartExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.StartExecution'].post(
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

export function getPostXAmzTargetAWSStepFunctionsStartSyncExecutionKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.StartSyncExecution',
    '/#X-Amz-Target=AWSStepFunctions.StartSyncExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsStartSyncExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsStartSyncExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StartSyncExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.StartSyncExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsStopExecutionKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.StopExecution',
    '/#X-Amz-Target=AWSStepFunctions.StopExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsStopExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsStopExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.StopExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.StopExecution'].post(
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

export function getPostXAmzTargetAWSStepFunctionsTagResourceKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.TagResource',
    '/#X-Amz-Target=AWSStepFunctions.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.TagResource'].post(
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

export function getPostXAmzTargetAWSStepFunctionsUntagResourceKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.UntagResource',
    '/#X-Amz-Target=AWSStepFunctions.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.UntagResource'].post(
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

export function getPostXAmzTargetAWSStepFunctionsUpdateMapRunKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.UpdateMapRun',
    '/#X-Amz-Target=AWSStepFunctions.UpdateMapRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsUpdateMapRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsUpdateMapRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateMapRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSStepFunctions.UpdateMapRun'].post(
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

export function getPostXAmzTargetAWSStepFunctionsUpdateStateMachineKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.UpdateStateMachine',
    '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachine',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsUpdateStateMachine<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsUpdateStateMachineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachine']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.UpdateStateMachine'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSStepFunctionsUpdateStateMachineAliasKey() {
  return [
    '#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias',
    '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSStepFunctionsUpdateStateMachineAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSStepFunctionsUpdateStateMachineAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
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
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSStepFunctions.UpdateStateMachineAlias'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
