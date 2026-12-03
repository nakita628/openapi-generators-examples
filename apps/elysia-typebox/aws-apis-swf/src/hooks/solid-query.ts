import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions',
    '/#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions',
    '/#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks',
    '/#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceCountPendingActivityTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks',
    '/#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType',
    '/#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceDeprecateActivityType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceDeprecateDomainMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DeprecateDomain',
    '/#X-Amz-Target=SimpleWorkflowService.DeprecateDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceDeprecateDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceDeprecateDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.DeprecateDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceDeprecateDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']>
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetSimpleWorkflowServiceDeprecateDomainMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType',
    '/#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceDeprecateWorkflowType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceDescribeActivityTypeMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DescribeActivityType',
    '/#X-Amz-Target=SimpleWorkflowService.DescribeActivityType',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceDescribeActivityTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceDescribeActivityTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.DescribeActivityType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceDescribeActivityType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeActivityType']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceDescribeActivityTypeMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceDescribeDomainMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DescribeDomain',
    '/#X-Amz-Target=SimpleWorkflowService.DescribeDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceDescribeDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceDescribeDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.DescribeDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceDescribeDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']>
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetSimpleWorkflowServiceDescribeDomainMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution',
    '/#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType',
    '/#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory',
    '/#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceListActivityTypesMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListActivityTypes',
    '/#X-Amz-Target=SimpleWorkflowService.ListActivityTypes',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceListActivityTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceListActivityTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.ListActivityTypes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceListActivityTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']>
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListActivityTypes']['post']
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
    const mutationDefaults = getPostXAmzTargetSimpleWorkflowServiceListActivityTypesMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions',
    '/#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceListDomainsMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListDomains',
    '/#X-Amz-Target=SimpleWorkflowService.ListDomains',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceListDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceListDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SimpleWorkflowService.ListDomains'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceListDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListDomains']['post']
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
    const mutationDefaults = getPostXAmzTargetSimpleWorkflowServiceListDomainsMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions',
    '/#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListTagsForResource',
    '/#X-Amz-Target=SimpleWorkflowService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListTagsForResource']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceListWorkflowTypesMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes',
    '/#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceListWorkflowTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceListWorkflowTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceListWorkflowTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']>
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes']['post']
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
    const mutationDefaults = getPostXAmzTargetSimpleWorkflowServiceListWorkflowTypesMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServicePollForActivityTaskMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.PollForActivityTask',
    '/#X-Amz-Target=SimpleWorkflowService.PollForActivityTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServicePollForActivityTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServicePollForActivityTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.PollForActivityTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServicePollForActivityTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']>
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForActivityTask']['post']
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
      getPostXAmzTargetSimpleWorkflowServicePollForActivityTaskMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServicePollForDecisionTaskMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask',
    '/#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServicePollForDecisionTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServicePollForDecisionTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServicePollForDecisionTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']>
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask']['post']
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
      getPostXAmzTargetSimpleWorkflowServicePollForDecisionTaskMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat',
    '/#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceRegisterActivityTypeMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RegisterActivityType',
    '/#X-Amz-Target=SimpleWorkflowService.RegisterActivityType',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceRegisterActivityTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceRegisterActivityTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.RegisterActivityType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceRegisterActivityType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterActivityType']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceRegisterActivityTypeMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceRegisterDomainMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RegisterDomain',
    '/#X-Amz-Target=SimpleWorkflowService.RegisterDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceRegisterDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceRegisterDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.RegisterDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceRegisterDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']>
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetSimpleWorkflowServiceRegisterDomainMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType',
    '/#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceRegisterWorkflowType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution',
    '/#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled',
    '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted',
    '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed',
    '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailed<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted',
    '/#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution',
    '/#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceSignalWorkflowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution',
    '/#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceStartWorkflowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.TagResource',
    '/#X-Amz-Target=SimpleWorkflowService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SimpleWorkflowService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetSimpleWorkflowServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution',
    '/#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType',
    '/#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceUndeprecateActivityType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceUndeprecateDomainMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain',
    '/#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceUndeprecateDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceUndeprecateDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceUndeprecateDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']>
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetSimpleWorkflowServiceUndeprecateDomainMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType',
    '/#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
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
          (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType']['post']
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
      getPostXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeMutationOptions<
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

export function getPostXAmzTargetSimpleWorkflowServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=SimpleWorkflowService.UntagResource',
    '/#X-Amz-Target=SimpleWorkflowService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSimpleWorkflowServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSimpleWorkflowServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SimpleWorkflowService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSimpleWorkflowServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SimpleWorkflowService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetSimpleWorkflowServiceUntagResourceMutationOptions<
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
