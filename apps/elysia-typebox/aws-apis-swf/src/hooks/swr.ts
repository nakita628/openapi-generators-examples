import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions'] as const
}

export function getXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions'] as const
}

export function getXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks'] as const
}

export function getXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks'] as const
}

export function getXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType'] as const
}

export function getXAmzTargetSimpleWorkflowServiceDeprecateDomainKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain'] as const
}

export function getXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType'] as const
}

export function getXAmzTargetSimpleWorkflowServiceDescribeActivityTypeKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType'] as const
}

export function getXAmzTargetSimpleWorkflowServiceDescribeDomainKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.DescribeDomain'] as const
}

export function getXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution'] as const
}

export function getXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType'] as const
}

export function getXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory'] as const
}

export function getXAmzTargetSimpleWorkflowServiceListActivityTypesKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes'] as const
}

export function getXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions'] as const
}

export function getXAmzTargetSimpleWorkflowServiceListDomainsKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.ListDomains'] as const
}

export function getXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions'] as const
}

export function getXAmzTargetSimpleWorkflowServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource'] as const
}

export function getXAmzTargetSimpleWorkflowServiceListWorkflowTypesKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes'] as const
}

export function getXAmzTargetSimpleWorkflowServicePollForActivityTaskKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask'] as const
}

export function getXAmzTargetSimpleWorkflowServicePollForDecisionTaskKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask'] as const
}

export function getXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat'] as const
}

export function getXAmzTargetSimpleWorkflowServiceRegisterActivityTypeKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType'] as const
}

export function getXAmzTargetSimpleWorkflowServiceRegisterDomainKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.RegisterDomain'] as const
}

export function getXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType'] as const
}

export function getXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution'] as const
}

export function getXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled'] as const
}

export function getXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted'] as const
}

export function getXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed'] as const
}

export function getXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted'] as const
}

export function getXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution'] as const
}

export function getXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution'] as const
}

export function getXAmzTargetSimpleWorkflowServiceTagResourceKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.TagResource'] as const
}

export function getXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution'] as const
}

export function getXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType'] as const
}

export function getXAmzTargetSimpleWorkflowServiceUndeprecateDomainKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain'] as const
}

export function getXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType'] as const
}

export function getXAmzTargetSimpleWorkflowServiceUntagResourceKey() {
  return ['#X-Amz-Target=SimpleWorkflowService.UntagResource'] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions',
    '/#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions',
    '/#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks',
    '/#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceCountPendingActivityTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks',
    '/#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType',
    '/#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceDeprecateActivityType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceDeprecateDomainKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DeprecateDomain',
    '/#X-Amz-Target=SimpleWorkflowService.DeprecateDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceDeprecateDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceDeprecateDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.DeprecateDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType',
    '/#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceDeprecateWorkflowType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceDescribeActivityTypeKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DescribeActivityType',
    '/#X-Amz-Target=SimpleWorkflowService.DescribeActivityType',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceDescribeActivityType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceDescribeActivityTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.DescribeActivityType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceDescribeDomainKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DescribeDomain',
    '/#X-Amz-Target=SimpleWorkflowService.DescribeDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceDescribeDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceDescribeDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.DescribeDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution',
    '/#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType',
    '/#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceDescribeWorkflowType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory',
    '/#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceListActivityTypesKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListActivityTypes',
    '/#X-Amz-Target=SimpleWorkflowService.ListActivityTypes',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceListActivityTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceListActivityTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.ListActivityTypes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions',
    '/#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceListDomainsKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListDomains',
    '/#X-Amz-Target=SimpleWorkflowService.ListDomains',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceListDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceListDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.ListDomains'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions',
    '/#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListTagsForResource',
    '/#X-Amz-Target=SimpleWorkflowService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceListWorkflowTypesKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes',
    '/#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceListWorkflowTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceListWorkflowTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServicePollForActivityTaskKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.PollForActivityTask',
    '/#X-Amz-Target=SimpleWorkflowService.PollForActivityTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServicePollForActivityTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServicePollForActivityTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.PollForActivityTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServicePollForDecisionTaskKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask',
    '/#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServicePollForDecisionTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServicePollForDecisionTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat',
    '/#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceRegisterActivityTypeKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RegisterActivityType',
    '/#X-Amz-Target=SimpleWorkflowService.RegisterActivityType',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceRegisterActivityType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceRegisterActivityTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.RegisterActivityType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceRegisterDomainKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RegisterDomain',
    '/#X-Amz-Target=SimpleWorkflowService.RegisterDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceRegisterDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceRegisterDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.RegisterDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType',
    '/#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceRegisterWorkflowType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution',
    '/#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled',
    '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted',
    '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed',
    '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailed<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted',
    '/#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution',
    '/#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceSignalWorkflowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution',
    '/#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceStartWorkflowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceTagResourceKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.TagResource',
    '/#X-Amz-Target=SimpleWorkflowService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution',
    '/#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType',
    '/#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceUndeprecateActivityType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceUndeprecateDomainKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain',
    '/#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceUndeprecateDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceUndeprecateDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType',
    '/#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSimpleWorkflowServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.UntagResource',
    '/#X-Amz-Target=SimpleWorkflowService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSimpleWorkflowServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSimpleWorkflowServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SimpleWorkflowService.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
