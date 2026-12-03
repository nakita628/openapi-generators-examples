import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSEventsActivateEventSourceKey() {
  return ['#X-Amz-Target=AWSEvents.ActivateEventSource'] as const
}

export function getXAmzTargetAWSEventsCancelReplayKey() {
  return ['#X-Amz-Target=AWSEvents.CancelReplay'] as const
}

export function getXAmzTargetAWSEventsCreateApiDestinationKey() {
  return ['#X-Amz-Target=AWSEvents.CreateApiDestination'] as const
}

export function getXAmzTargetAWSEventsCreateArchiveKey() {
  return ['#X-Amz-Target=AWSEvents.CreateArchive'] as const
}

export function getXAmzTargetAWSEventsCreateConnectionKey() {
  return ['#X-Amz-Target=AWSEvents.CreateConnection'] as const
}

export function getXAmzTargetAWSEventsCreateEndpointKey() {
  return ['#X-Amz-Target=AWSEvents.CreateEndpoint'] as const
}

export function getXAmzTargetAWSEventsCreateEventBusKey() {
  return ['#X-Amz-Target=AWSEvents.CreateEventBus'] as const
}

export function getXAmzTargetAWSEventsCreatePartnerEventSourceKey() {
  return ['#X-Amz-Target=AWSEvents.CreatePartnerEventSource'] as const
}

export function getXAmzTargetAWSEventsDeactivateEventSourceKey() {
  return ['#X-Amz-Target=AWSEvents.DeactivateEventSource'] as const
}

export function getXAmzTargetAWSEventsDeauthorizeConnectionKey() {
  return ['#X-Amz-Target=AWSEvents.DeauthorizeConnection'] as const
}

export function getXAmzTargetAWSEventsDeleteApiDestinationKey() {
  return ['#X-Amz-Target=AWSEvents.DeleteApiDestination'] as const
}

export function getXAmzTargetAWSEventsDeleteArchiveKey() {
  return ['#X-Amz-Target=AWSEvents.DeleteArchive'] as const
}

export function getXAmzTargetAWSEventsDeleteConnectionKey() {
  return ['#X-Amz-Target=AWSEvents.DeleteConnection'] as const
}

export function getXAmzTargetAWSEventsDeleteEndpointKey() {
  return ['#X-Amz-Target=AWSEvents.DeleteEndpoint'] as const
}

export function getXAmzTargetAWSEventsDeleteEventBusKey() {
  return ['#X-Amz-Target=AWSEvents.DeleteEventBus'] as const
}

export function getXAmzTargetAWSEventsDeletePartnerEventSourceKey() {
  return ['#X-Amz-Target=AWSEvents.DeletePartnerEventSource'] as const
}

export function getXAmzTargetAWSEventsDeleteRuleKey() {
  return ['#X-Amz-Target=AWSEvents.DeleteRule'] as const
}

export function getXAmzTargetAWSEventsDescribeApiDestinationKey() {
  return ['#X-Amz-Target=AWSEvents.DescribeApiDestination'] as const
}

export function getXAmzTargetAWSEventsDescribeArchiveKey() {
  return ['#X-Amz-Target=AWSEvents.DescribeArchive'] as const
}

export function getXAmzTargetAWSEventsDescribeConnectionKey() {
  return ['#X-Amz-Target=AWSEvents.DescribeConnection'] as const
}

export function getXAmzTargetAWSEventsDescribeEndpointKey() {
  return ['#X-Amz-Target=AWSEvents.DescribeEndpoint'] as const
}

export function getXAmzTargetAWSEventsDescribeEventBusKey() {
  return ['#X-Amz-Target=AWSEvents.DescribeEventBus'] as const
}

export function getXAmzTargetAWSEventsDescribeEventSourceKey() {
  return ['#X-Amz-Target=AWSEvents.DescribeEventSource'] as const
}

export function getXAmzTargetAWSEventsDescribePartnerEventSourceKey() {
  return ['#X-Amz-Target=AWSEvents.DescribePartnerEventSource'] as const
}

export function getXAmzTargetAWSEventsDescribeReplayKey() {
  return ['#X-Amz-Target=AWSEvents.DescribeReplay'] as const
}

export function getXAmzTargetAWSEventsDescribeRuleKey() {
  return ['#X-Amz-Target=AWSEvents.DescribeRule'] as const
}

export function getXAmzTargetAWSEventsDisableRuleKey() {
  return ['#X-Amz-Target=AWSEvents.DisableRule'] as const
}

export function getXAmzTargetAWSEventsEnableRuleKey() {
  return ['#X-Amz-Target=AWSEvents.EnableRule'] as const
}

export function getXAmzTargetAWSEventsListApiDestinationsKey() {
  return ['#X-Amz-Target=AWSEvents.ListApiDestinations'] as const
}

export function getXAmzTargetAWSEventsListArchivesKey() {
  return ['#X-Amz-Target=AWSEvents.ListArchives'] as const
}

export function getXAmzTargetAWSEventsListConnectionsKey() {
  return ['#X-Amz-Target=AWSEvents.ListConnections'] as const
}

export function getXAmzTargetAWSEventsListEndpointsKey() {
  return ['#X-Amz-Target=AWSEvents.ListEndpoints'] as const
}

export function getXAmzTargetAWSEventsListEventBusesKey() {
  return ['#X-Amz-Target=AWSEvents.ListEventBuses'] as const
}

export function getXAmzTargetAWSEventsListEventSourcesKey() {
  return ['#X-Amz-Target=AWSEvents.ListEventSources'] as const
}

export function getXAmzTargetAWSEventsListPartnerEventSourceAccountsKey() {
  return ['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts'] as const
}

export function getXAmzTargetAWSEventsListPartnerEventSourcesKey() {
  return ['#X-Amz-Target=AWSEvents.ListPartnerEventSources'] as const
}

export function getXAmzTargetAWSEventsListReplaysKey() {
  return ['#X-Amz-Target=AWSEvents.ListReplays'] as const
}

export function getXAmzTargetAWSEventsListRuleNamesByTargetKey() {
  return ['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget'] as const
}

export function getXAmzTargetAWSEventsListRulesKey() {
  return ['#X-Amz-Target=AWSEvents.ListRules'] as const
}

export function getXAmzTargetAWSEventsListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSEvents.ListTagsForResource'] as const
}

export function getXAmzTargetAWSEventsListTargetsByRuleKey() {
  return ['#X-Amz-Target=AWSEvents.ListTargetsByRule'] as const
}

export function getXAmzTargetAWSEventsPutEventsKey() {
  return ['#X-Amz-Target=AWSEvents.PutEvents'] as const
}

export function getXAmzTargetAWSEventsPutPartnerEventsKey() {
  return ['#X-Amz-Target=AWSEvents.PutPartnerEvents'] as const
}

export function getXAmzTargetAWSEventsPutPermissionKey() {
  return ['#X-Amz-Target=AWSEvents.PutPermission'] as const
}

export function getXAmzTargetAWSEventsPutRuleKey() {
  return ['#X-Amz-Target=AWSEvents.PutRule'] as const
}

export function getXAmzTargetAWSEventsPutTargetsKey() {
  return ['#X-Amz-Target=AWSEvents.PutTargets'] as const
}

export function getXAmzTargetAWSEventsRemovePermissionKey() {
  return ['#X-Amz-Target=AWSEvents.RemovePermission'] as const
}

export function getXAmzTargetAWSEventsRemoveTargetsKey() {
  return ['#X-Amz-Target=AWSEvents.RemoveTargets'] as const
}

export function getXAmzTargetAWSEventsStartReplayKey() {
  return ['#X-Amz-Target=AWSEvents.StartReplay'] as const
}

export function getXAmzTargetAWSEventsTagResourceKey() {
  return ['#X-Amz-Target=AWSEvents.TagResource'] as const
}

export function getXAmzTargetAWSEventsTestEventPatternKey() {
  return ['#X-Amz-Target=AWSEvents.TestEventPattern'] as const
}

export function getXAmzTargetAWSEventsUntagResourceKey() {
  return ['#X-Amz-Target=AWSEvents.UntagResource'] as const
}

export function getXAmzTargetAWSEventsUpdateApiDestinationKey() {
  return ['#X-Amz-Target=AWSEvents.UpdateApiDestination'] as const
}

export function getXAmzTargetAWSEventsUpdateArchiveKey() {
  return ['#X-Amz-Target=AWSEvents.UpdateArchive'] as const
}

export function getXAmzTargetAWSEventsUpdateConnectionKey() {
  return ['#X-Amz-Target=AWSEvents.UpdateConnection'] as const
}

export function getXAmzTargetAWSEventsUpdateEndpointKey() {
  return ['#X-Amz-Target=AWSEvents.UpdateEndpoint'] as const
}

export function getPostXAmzTargetAWSEventsActivateEventSourceMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ActivateEventSource',
    '/#X-Amz-Target=AWSEvents.ActivateEventSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsActivateEventSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsActivateEventSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ActivateEventSource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsActivateEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsActivateEventSourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsCancelReplayMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.CancelReplay',
    '/#X-Amz-Target=AWSEvents.CancelReplay',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsCancelReplayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsCancelReplayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.CancelReplay'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsCancelReplay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsCancelReplayMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsCreateApiDestinationMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreateApiDestination',
    '/#X-Amz-Target=AWSEvents.CreateApiDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsCreateApiDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsCreateApiDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.CreateApiDestination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsCreateApiDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsCreateApiDestinationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsCreateArchiveMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreateArchive',
    '/#X-Amz-Target=AWSEvents.CreateArchive',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsCreateArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsCreateArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.CreateArchive'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsCreateArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsCreateArchiveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsCreateConnectionMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreateConnection',
    '/#X-Amz-Target=AWSEvents.CreateConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsCreateConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsCreateConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.CreateConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsCreateConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsCreateConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsCreateEndpointMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreateEndpoint',
    '/#X-Amz-Target=AWSEvents.CreateEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsCreateEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsCreateEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.CreateEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsCreateEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsCreateEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsCreateEventBusMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreateEventBus',
    '/#X-Amz-Target=AWSEvents.CreateEventBus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsCreateEventBusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsCreateEventBusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.CreateEventBus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsCreateEventBus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsCreateEventBusMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsCreatePartnerEventSourceMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreatePartnerEventSource',
    '/#X-Amz-Target=AWSEvents.CreatePartnerEventSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsCreatePartnerEventSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsCreatePartnerEventSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.CreatePartnerEventSource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsCreatePartnerEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsCreatePartnerEventSourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDeactivateEventSourceMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeactivateEventSource',
    '/#X-Amz-Target=AWSEvents.DeactivateEventSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDeactivateEventSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDeactivateEventSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DeactivateEventSource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDeactivateEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDeactivateEventSourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDeauthorizeConnectionMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeauthorizeConnection',
    '/#X-Amz-Target=AWSEvents.DeauthorizeConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDeauthorizeConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDeauthorizeConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DeauthorizeConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDeauthorizeConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDeauthorizeConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDeleteApiDestinationMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteApiDestination',
    '/#X-Amz-Target=AWSEvents.DeleteApiDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDeleteApiDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDeleteApiDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteApiDestination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDeleteApiDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDeleteApiDestinationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDeleteArchiveMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteArchive',
    '/#X-Amz-Target=AWSEvents.DeleteArchive',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDeleteArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDeleteArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteArchive'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDeleteArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsDeleteArchiveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDeleteConnectionMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteConnection',
    '/#X-Amz-Target=AWSEvents.DeleteConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDeleteConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDeleteConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDeleteConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDeleteEndpointMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteEndpoint',
    '/#X-Amz-Target=AWSEvents.DeleteEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDeleteEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDeleteEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDeleteEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDeleteEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDeleteEventBusMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteEventBus',
    '/#X-Amz-Target=AWSEvents.DeleteEventBus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDeleteEventBusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDeleteEventBusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteEventBus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDeleteEventBus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDeleteEventBusMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDeletePartnerEventSourceMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeletePartnerEventSource',
    '/#X-Amz-Target=AWSEvents.DeletePartnerEventSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDeletePartnerEventSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDeletePartnerEventSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DeletePartnerEventSource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDeletePartnerEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDeletePartnerEventSourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDeleteRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteRule',
    '/#X-Amz-Target=AWSEvents.DeleteRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDeleteRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDeleteRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDeleteRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsDeleteRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDescribeApiDestinationMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeApiDestination',
    '/#X-Amz-Target=AWSEvents.DescribeApiDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDescribeApiDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDescribeApiDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeApiDestination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDescribeApiDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDescribeApiDestinationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDescribeArchiveMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeArchive',
    '/#X-Amz-Target=AWSEvents.DescribeArchive',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDescribeArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDescribeArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeArchive'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDescribeArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDescribeArchiveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDescribeConnectionMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeConnection',
    '/#X-Amz-Target=AWSEvents.DescribeConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDescribeConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDescribeConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDescribeConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDescribeConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDescribeEndpointMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeEndpoint',
    '/#X-Amz-Target=AWSEvents.DescribeEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDescribeEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDescribeEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDescribeEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDescribeEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDescribeEventBusMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeEventBus',
    '/#X-Amz-Target=AWSEvents.DescribeEventBus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDescribeEventBusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDescribeEventBusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeEventBus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDescribeEventBus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDescribeEventBusMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDescribeEventSourceMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeEventSource',
    '/#X-Amz-Target=AWSEvents.DescribeEventSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDescribeEventSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDescribeEventSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeEventSource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDescribeEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDescribeEventSourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDescribePartnerEventSourceMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribePartnerEventSource',
    '/#X-Amz-Target=AWSEvents.DescribePartnerEventSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDescribePartnerEventSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDescribePartnerEventSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSEvents.DescribePartnerEventSource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDescribePartnerEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDescribePartnerEventSourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDescribeReplayMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeReplay',
    '/#X-Amz-Target=AWSEvents.DescribeReplay',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDescribeReplayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDescribeReplayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeReplay'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDescribeReplay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsDescribeReplayMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDescribeRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeRule',
    '/#X-Amz-Target=AWSEvents.DescribeRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDescribeRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDescribeRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDescribeRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsDescribeRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsDisableRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DisableRule',
    '/#X-Amz-Target=AWSEvents.DisableRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsDisableRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsDisableRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.DisableRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsDisableRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsDisableRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsEnableRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.EnableRule',
    '/#X-Amz-Target=AWSEvents.EnableRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsEnableRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsEnableRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.EnableRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsEnableRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsEnableRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListApiDestinationsMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListApiDestinations',
    '/#X-Amz-Target=AWSEvents.ListApiDestinations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListApiDestinationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListApiDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListApiDestinations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListApiDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsListApiDestinationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListArchivesMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListArchives',
    '/#X-Amz-Target=AWSEvents.ListArchives',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListArchivesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListArchivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListArchives'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListArchives<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsListArchivesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListConnectionsMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListConnections',
    '/#X-Amz-Target=AWSEvents.ListConnections',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListConnections'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsListConnectionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListEndpointsMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListEndpoints',
    '/#X-Amz-Target=AWSEvents.ListEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListEndpoints'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsListEndpointsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListEventBusesMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListEventBuses',
    '/#X-Amz-Target=AWSEvents.ListEventBuses',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListEventBusesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListEventBusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListEventBuses'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListEventBuses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsListEventBusesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListEventSourcesMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListEventSources',
    '/#X-Amz-Target=AWSEvents.ListEventSources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListEventSourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListEventSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListEventSources'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListEventSources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsListEventSourcesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListPartnerEventSourceAccountsMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts',
    '/#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListPartnerEventSourceAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListPartnerEventSourceAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListPartnerEventSourceAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']>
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
                (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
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
      getPostXAmzTargetAWSEventsListPartnerEventSourceAccountsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListPartnerEventSourcesMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListPartnerEventSources',
    '/#X-Amz-Target=AWSEvents.ListPartnerEventSources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListPartnerEventSourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListPartnerEventSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListPartnerEventSources'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListPartnerEventSources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsListPartnerEventSourcesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListReplaysMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListReplays',
    '/#X-Amz-Target=AWSEvents.ListReplays',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListReplaysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListReplaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListReplays'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListReplays<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsListReplaysMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListRuleNamesByTargetMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListRuleNamesByTarget',
    '/#X-Amz-Target=AWSEvents.ListRuleNamesByTarget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListRuleNamesByTargetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListRuleNamesByTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListRuleNamesByTarget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsListRuleNamesByTargetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListRulesMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListRules',
    '/#X-Amz-Target=AWSEvents.ListRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListRules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsListRulesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListTagsForResource',
    '/#X-Amz-Target=AWSEvents.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsListTagsForResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsListTargetsByRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListTargetsByRule',
    '/#X-Amz-Target=AWSEvents.ListTargetsByRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsListTargetsByRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsListTargetsByRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.ListTargetsByRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsListTargetsByRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsListTargetsByRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsPutEventsMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.PutEvents',
    '/#X-Amz-Target=AWSEvents.PutEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsPutEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsPutEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.PutEvents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsPutEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsPutEventsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsPutPartnerEventsMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.PutPartnerEvents',
    '/#X-Amz-Target=AWSEvents.PutPartnerEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsPutPartnerEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsPutPartnerEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.PutPartnerEvents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsPutPartnerEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsPutPartnerEventsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsPutPermissionMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.PutPermission',
    '/#X-Amz-Target=AWSEvents.PutPermission',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsPutPermissionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsPutPermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.PutPermission'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsPutPermission<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsPutPermissionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsPutRuleMutationKey() {
  return ['#X-Amz-Target=AWSEvents.PutRule', '/#X-Amz-Target=AWSEvents.PutRule', 'POST'] as const
}

export function getPostXAmzTargetAWSEventsPutRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsPutRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.PutRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsPutRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsPutRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsPutTargetsMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.PutTargets',
    '/#X-Amz-Target=AWSEvents.PutTargets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsPutTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsPutTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.PutTargets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsPutTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsPutTargetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsRemovePermissionMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.RemovePermission',
    '/#X-Amz-Target=AWSEvents.RemovePermission',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsRemovePermissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsRemovePermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.RemovePermission'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsRemovePermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsRemovePermissionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsRemoveTargetsMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.RemoveTargets',
    '/#X-Amz-Target=AWSEvents.RemoveTargets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsRemoveTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsRemoveTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.RemoveTargets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsRemoveTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsRemoveTargetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsStartReplayMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.StartReplay',
    '/#X-Amz-Target=AWSEvents.StartReplay',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsStartReplayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsStartReplayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.StartReplay'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsStartReplay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsStartReplayMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.TagResource',
    '/#X-Amz-Target=AWSEvents.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsTagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsTestEventPatternMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.TestEventPattern',
    '/#X-Amz-Target=AWSEvents.TestEventPattern',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsTestEventPatternMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsTestEventPatternMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.TestEventPattern'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsTestEventPattern<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsTestEventPatternMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.UntagResource',
    '/#X-Amz-Target=AWSEvents.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsUntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsUpdateApiDestinationMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.UpdateApiDestination',
    '/#X-Amz-Target=AWSEvents.UpdateApiDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsUpdateApiDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsUpdateApiDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.UpdateApiDestination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsUpdateApiDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsUpdateApiDestinationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsUpdateArchiveMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.UpdateArchive',
    '/#X-Amz-Target=AWSEvents.UpdateArchive',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsUpdateArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsUpdateArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.UpdateArchive'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsUpdateArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSEventsUpdateArchiveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsUpdateConnectionMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.UpdateConnection',
    '/#X-Amz-Target=AWSEvents.UpdateConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsUpdateConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsUpdateConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.UpdateConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsUpdateConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsUpdateConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSEventsUpdateEndpointMutationKey() {
  return [
    '#X-Amz-Target=AWSEvents.UpdateEndpoint',
    '/#X-Amz-Target=AWSEvents.UpdateEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEventsUpdateEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEventsUpdateEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSEvents.UpdateEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSEventsUpdateEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSEventsUpdateEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
