import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSEventsActivateEventSourceKey() {
  return [
    '#X-Amz-Target=AWSEvents.ActivateEventSource',
    '/#X-Amz-Target=AWSEvents.ActivateEventSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsActivateEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsActivateEventSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ActivateEventSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ActivateEventSource'].post(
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

export function getPostXAmzTargetAWSEventsCancelReplayKey() {
  return [
    '#X-Amz-Target=AWSEvents.CancelReplay',
    '/#X-Amz-Target=AWSEvents.CancelReplay',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsCancelReplay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsCancelReplayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CancelReplay']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.CancelReplay'].post(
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

export function getPostXAmzTargetAWSEventsCreateApiDestinationKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreateApiDestination',
    '/#X-Amz-Target=AWSEvents.CreateApiDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsCreateApiDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsCreateApiDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreateApiDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.CreateApiDestination'].post(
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

export function getPostXAmzTargetAWSEventsCreateArchiveKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreateArchive',
    '/#X-Amz-Target=AWSEvents.CreateArchive',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsCreateArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsCreateArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateArchive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.CreateArchive'].post(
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

export function getPostXAmzTargetAWSEventsCreateConnectionKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreateConnection',
    '/#X-Amz-Target=AWSEvents.CreateConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsCreateConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsCreateConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreateConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.CreateConnection'].post(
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

export function getPostXAmzTargetAWSEventsCreateEndpointKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreateEndpoint',
    '/#X-Amz-Target=AWSEvents.CreateEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsCreateEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsCreateEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreateEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.CreateEndpoint'].post(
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

export function getPostXAmzTargetAWSEventsCreateEventBusKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreateEventBus',
    '/#X-Amz-Target=AWSEvents.CreateEventBus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsCreateEventBus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsCreateEventBusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreateEventBus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.CreateEventBus'].post(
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

export function getPostXAmzTargetAWSEventsCreatePartnerEventSourceKey() {
  return [
    '#X-Amz-Target=AWSEvents.CreatePartnerEventSource',
    '/#X-Amz-Target=AWSEvents.CreatePartnerEventSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsCreatePartnerEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsCreatePartnerEventSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.CreatePartnerEventSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSEvents.CreatePartnerEventSource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSEventsDeactivateEventSourceKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeactivateEventSource',
    '/#X-Amz-Target=AWSEvents.DeactivateEventSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDeactivateEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDeactivateEventSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeactivateEventSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DeactivateEventSource'].post(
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

export function getPostXAmzTargetAWSEventsDeauthorizeConnectionKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeauthorizeConnection',
    '/#X-Amz-Target=AWSEvents.DeauthorizeConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDeauthorizeConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDeauthorizeConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeauthorizeConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DeauthorizeConnection'].post(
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

export function getPostXAmzTargetAWSEventsDeleteApiDestinationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteApiDestination',
    '/#X-Amz-Target=AWSEvents.DeleteApiDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDeleteApiDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDeleteApiDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeleteApiDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteApiDestination'].post(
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

export function getPostXAmzTargetAWSEventsDeleteArchiveKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteArchive',
    '/#X-Amz-Target=AWSEvents.DeleteArchive',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDeleteArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDeleteArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteArchive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteArchive'].post(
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

export function getPostXAmzTargetAWSEventsDeleteConnectionKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteConnection',
    '/#X-Amz-Target=AWSEvents.DeleteConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDeleteConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeleteConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteConnection'].post(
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

export function getPostXAmzTargetAWSEventsDeleteEndpointKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteEndpoint',
    '/#X-Amz-Target=AWSEvents.DeleteEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDeleteEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDeleteEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeleteEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteEndpoint'].post(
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

export function getPostXAmzTargetAWSEventsDeleteEventBusKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteEventBus',
    '/#X-Amz-Target=AWSEvents.DeleteEventBus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDeleteEventBus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDeleteEventBusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeleteEventBus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteEventBus'].post(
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

export function getPostXAmzTargetAWSEventsDeletePartnerEventSourceKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeletePartnerEventSource',
    '/#X-Amz-Target=AWSEvents.DeletePartnerEventSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDeletePartnerEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDeletePartnerEventSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DeletePartnerEventSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSEvents.DeletePartnerEventSource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSEventsDeleteRuleKey() {
  return [
    '#X-Amz-Target=AWSEvents.DeleteRule',
    '/#X-Amz-Target=AWSEvents.DeleteRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDeleteRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDeleteRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DeleteRule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DeleteRule'].post(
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

export function getPostXAmzTargetAWSEventsDescribeApiDestinationKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeApiDestination',
    '/#X-Amz-Target=AWSEvents.DescribeApiDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDescribeApiDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDescribeApiDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeApiDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeApiDestination'].post(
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

export function getPostXAmzTargetAWSEventsDescribeArchiveKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeArchive',
    '/#X-Amz-Target=AWSEvents.DescribeArchive',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDescribeArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDescribeArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeArchive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeArchive'].post(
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

export function getPostXAmzTargetAWSEventsDescribeConnectionKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeConnection',
    '/#X-Amz-Target=AWSEvents.DescribeConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDescribeConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDescribeConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeConnection'].post(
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

export function getPostXAmzTargetAWSEventsDescribeEndpointKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeEndpoint',
    '/#X-Amz-Target=AWSEvents.DescribeEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDescribeEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDescribeEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeEndpoint'].post(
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

export function getPostXAmzTargetAWSEventsDescribeEventBusKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeEventBus',
    '/#X-Amz-Target=AWSEvents.DescribeEventBus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDescribeEventBus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDescribeEventBusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeEventBus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeEventBus'].post(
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

export function getPostXAmzTargetAWSEventsDescribeEventSourceKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeEventSource',
    '/#X-Amz-Target=AWSEvents.DescribeEventSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDescribeEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDescribeEventSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeEventSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeEventSource'].post(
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

export function getPostXAmzTargetAWSEventsDescribePartnerEventSourceKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribePartnerEventSource',
    '/#X-Amz-Target=AWSEvents.DescribePartnerEventSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDescribePartnerEventSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDescribePartnerEventSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribePartnerEventSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSEvents.DescribePartnerEventSource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSEventsDescribeReplayKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeReplay',
    '/#X-Amz-Target=AWSEvents.DescribeReplay',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDescribeReplay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDescribeReplayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.DescribeReplay']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeReplay'].post(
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

export function getPostXAmzTargetAWSEventsDescribeRuleKey() {
  return [
    '#X-Amz-Target=AWSEvents.DescribeRule',
    '/#X-Amz-Target=AWSEvents.DescribeRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDescribeRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDescribeRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DescribeRule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DescribeRule'].post(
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

export function getPostXAmzTargetAWSEventsDisableRuleKey() {
  return [
    '#X-Amz-Target=AWSEvents.DisableRule',
    '/#X-Amz-Target=AWSEvents.DisableRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsDisableRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsDisableRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.DisableRule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.DisableRule'].post(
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

export function getPostXAmzTargetAWSEventsEnableRuleKey() {
  return [
    '#X-Amz-Target=AWSEvents.EnableRule',
    '/#X-Amz-Target=AWSEvents.EnableRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsEnableRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsEnableRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.EnableRule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.EnableRule'].post(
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

export function getPostXAmzTargetAWSEventsListApiDestinationsKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListApiDestinations',
    '/#X-Amz-Target=AWSEvents.ListApiDestinations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListApiDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListApiDestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListApiDestinations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListApiDestinations'].post(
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

export function getPostXAmzTargetAWSEventsListArchivesKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListArchives',
    '/#X-Amz-Target=AWSEvents.ListArchives',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListArchives<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListArchivesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListArchives']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListArchives'].post(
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

export function getPostXAmzTargetAWSEventsListConnectionsKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListConnections',
    '/#X-Amz-Target=AWSEvents.ListConnections',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListConnections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListConnections'].post(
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

export function getPostXAmzTargetAWSEventsListEndpointsKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListEndpoints',
    '/#X-Amz-Target=AWSEvents.ListEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEndpoints']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListEndpoints'].post(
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

export function getPostXAmzTargetAWSEventsListEventBusesKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListEventBuses',
    '/#X-Amz-Target=AWSEvents.ListEventBuses',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListEventBuses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListEventBusesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListEventBuses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListEventBuses'].post(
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

export function getPostXAmzTargetAWSEventsListEventSourcesKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListEventSources',
    '/#X-Amz-Target=AWSEvents.ListEventSources',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListEventSources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListEventSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListEventSources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListEventSources'].post(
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

export function getPostXAmzTargetAWSEventsListPartnerEventSourceAccountsKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts',
    '/#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListPartnerEventSourceAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListPartnerEventSourceAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSEventsListPartnerEventSourcesKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListPartnerEventSources',
    '/#X-Amz-Target=AWSEvents.ListPartnerEventSources',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListPartnerEventSources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListPartnerEventSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListPartnerEventSources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSEvents.ListPartnerEventSources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSEventsListReplaysKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListReplays',
    '/#X-Amz-Target=AWSEvents.ListReplays',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListReplays<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListReplaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListReplays']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListReplays'].post(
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

export function getPostXAmzTargetAWSEventsListRuleNamesByTargetKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListRuleNamesByTarget',
    '/#X-Amz-Target=AWSEvents.ListRuleNamesByTarget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListRuleNamesByTarget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListRuleNamesByTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListRuleNamesByTarget'].post(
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

export function getPostXAmzTargetAWSEventsListRulesKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListRules',
    '/#X-Amz-Target=AWSEvents.ListRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListRules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListRules'].post(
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

export function getPostXAmzTargetAWSEventsListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListTagsForResource',
    '/#X-Amz-Target=AWSEvents.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListTagsForResource'].post(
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

export function getPostXAmzTargetAWSEventsListTargetsByRuleKey() {
  return [
    '#X-Amz-Target=AWSEvents.ListTargetsByRule',
    '/#X-Amz-Target=AWSEvents.ListTargetsByRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsListTargetsByRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsListTargetsByRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.ListTargetsByRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.ListTargetsByRule'].post(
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

export function getPostXAmzTargetAWSEventsPutEventsKey() {
  return [
    '#X-Amz-Target=AWSEvents.PutEvents',
    '/#X-Amz-Target=AWSEvents.PutEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsPutEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsPutEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutEvents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.PutEvents'].post(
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

export function getPostXAmzTargetAWSEventsPutPartnerEventsKey() {
  return [
    '#X-Amz-Target=AWSEvents.PutPartnerEvents',
    '/#X-Amz-Target=AWSEvents.PutPartnerEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsPutPartnerEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsPutPartnerEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.PutPartnerEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.PutPartnerEvents'].post(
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

export function getPostXAmzTargetAWSEventsPutPermissionKey() {
  return [
    '#X-Amz-Target=AWSEvents.PutPermission',
    '/#X-Amz-Target=AWSEvents.PutPermission',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsPutPermission<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsPutPermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutPermission']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.PutPermission'].post(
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

export function getPostXAmzTargetAWSEventsPutRuleKey() {
  return ['#X-Amz-Target=AWSEvents.PutRule', '/#X-Amz-Target=AWSEvents.PutRule', 'POST'] as const
}

export function usePostXAmzTargetAWSEventsPutRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsPutRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutRule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.PutRule'].post(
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

export function getPostXAmzTargetAWSEventsPutTargetsKey() {
  return [
    '#X-Amz-Target=AWSEvents.PutTargets',
    '/#X-Amz-Target=AWSEvents.PutTargets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsPutTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsPutTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.PutTargets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.PutTargets'].post(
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

export function getPostXAmzTargetAWSEventsRemovePermissionKey() {
  return [
    '#X-Amz-Target=AWSEvents.RemovePermission',
    '/#X-Amz-Target=AWSEvents.RemovePermission',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsRemovePermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsRemovePermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.RemovePermission']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.RemovePermission'].post(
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

export function getPostXAmzTargetAWSEventsRemoveTargetsKey() {
  return [
    '#X-Amz-Target=AWSEvents.RemoveTargets',
    '/#X-Amz-Target=AWSEvents.RemoveTargets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsRemoveTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsRemoveTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.RemoveTargets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.RemoveTargets'].post(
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

export function getPostXAmzTargetAWSEventsStartReplayKey() {
  return [
    '#X-Amz-Target=AWSEvents.StartReplay',
    '/#X-Amz-Target=AWSEvents.StartReplay',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsStartReplay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsStartReplayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.StartReplay']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.StartReplay'].post(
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

export function getPostXAmzTargetAWSEventsTagResourceKey() {
  return [
    '#X-Amz-Target=AWSEvents.TagResource',
    '/#X-Amz-Target=AWSEvents.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.TagResource'].post(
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

export function getPostXAmzTargetAWSEventsTestEventPatternKey() {
  return [
    '#X-Amz-Target=AWSEvents.TestEventPattern',
    '/#X-Amz-Target=AWSEvents.TestEventPattern',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsTestEventPattern<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsTestEventPatternKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.TestEventPattern']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.TestEventPattern'].post(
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

export function getPostXAmzTargetAWSEventsUntagResourceKey() {
  return [
    '#X-Amz-Target=AWSEvents.UntagResource',
    '/#X-Amz-Target=AWSEvents.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UntagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.UntagResource'].post(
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

export function getPostXAmzTargetAWSEventsUpdateApiDestinationKey() {
  return [
    '#X-Amz-Target=AWSEvents.UpdateApiDestination',
    '/#X-Amz-Target=AWSEvents.UpdateApiDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsUpdateApiDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsUpdateApiDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']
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
              (typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.UpdateApiDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.UpdateApiDestination'].post(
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

export function getPostXAmzTargetAWSEventsUpdateArchiveKey() {
  return [
    '#X-Amz-Target=AWSEvents.UpdateArchive',
    '/#X-Amz-Target=AWSEvents.UpdateArchive',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsUpdateArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsUpdateArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateArchive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.UpdateArchive'].post(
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

export function getPostXAmzTargetAWSEventsUpdateConnectionKey() {
  return [
    '#X-Amz-Target=AWSEvents.UpdateConnection',
    '/#X-Amz-Target=AWSEvents.UpdateConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsUpdateConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsUpdateConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.UpdateConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.UpdateConnection'].post(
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

export function getPostXAmzTargetAWSEventsUpdateEndpointKey() {
  return [
    '#X-Amz-Target=AWSEvents.UpdateEndpoint',
    '/#X-Amz-Target=AWSEvents.UpdateEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSEventsUpdateEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSEventsUpdateEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEvents.UpdateEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSEvents.UpdateEndpoint'].post(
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
