import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCreateReplicationSetKey() {
  return ['createReplicationSet'] as const
}

export function getCreateResponsePlanKey() {
  return ['createResponsePlan'] as const
}

export function getCreateTimelineEventKey() {
  return ['createTimelineEvent'] as const
}

export function getDeleteIncidentRecordKey() {
  return ['deleteIncidentRecord'] as const
}

export function getDeleteReplicationSetArnKey() {
  return ['deleteReplicationSet#arn'] as const
}

export function getDeleteResourcePolicyKey() {
  return ['deleteResourcePolicy'] as const
}

export function getDeleteResponsePlanKey() {
  return ['deleteResponsePlan'] as const
}

export function getDeleteTimelineEventKey() {
  return ['deleteTimelineEvent'] as const
}

export function getGetIncidentRecordArnKey() {
  return ['getIncidentRecord#arn'] as const
}

export function getGetReplicationSetArnKey() {
  return ['getReplicationSet#arn'] as const
}

export function getGetResourcePoliciesResourceArnKey() {
  return ['getResourcePolicies#resourceArn'] as const
}

export function getGetResponsePlanArnKey() {
  return ['getResponsePlan#arn'] as const
}

export function getGetTimelineEventEventIdIncidentRecordArnKey() {
  return ['getTimelineEvent#eventId&incidentRecordArn'] as const
}

export function getListIncidentRecordsKey() {
  return ['listIncidentRecords'] as const
}

export function getListRelatedItemsKey() {
  return ['listRelatedItems'] as const
}

export function getListReplicationSetsKey() {
  return ['listReplicationSets'] as const
}

export function getListResponsePlansKey() {
  return ['listResponsePlans'] as const
}

export function getListTimelineEventsKey() {
  return ['listTimelineEvents'] as const
}

export function getPutResourcePolicyKey() {
  return ['putResourcePolicy'] as const
}

export function getStartIncidentKey() {
  return ['startIncident'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getUpdateDeletionProtectionKey() {
  return ['updateDeletionProtection'] as const
}

export function getUpdateIncidentRecordKey() {
  return ['updateIncidentRecord'] as const
}

export function getUpdateRelatedItemsKey() {
  return ['updateRelatedItems'] as const
}

export function getUpdateReplicationSetKey() {
  return ['updateReplicationSet'] as const
}

export function getUpdateResponsePlanKey() {
  return ['updateResponsePlan'] as const
}

export function getUpdateTimelineEventKey() {
  return ['updateTimelineEvent'] as const
}

export function getPostCreateReplicationSetKey() {
  return ['createReplicationSet', '/createReplicationSet', 'POST'] as const
}

export function usePostCreateReplicationSet<
  TError = Exclude<Awaited<ReturnType<typeof client.createReplicationSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createReplicationSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createReplicationSet.post>[0]
      options?: Parameters<typeof client.createReplicationSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateReplicationSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createReplicationSet.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createReplicationSet.post>[0]
        options?: Parameters<typeof client.createReplicationSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createReplicationSet.post>[0]
            options?: Parameters<typeof client.createReplicationSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createReplicationSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateResponsePlanKey() {
  return ['createResponsePlan', '/createResponsePlan', 'POST'] as const
}

export function usePostCreateResponsePlan<
  TError = Exclude<Awaited<ReturnType<typeof client.createResponsePlan.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createResponsePlan.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createResponsePlan.post>[0]
      options?: Parameters<typeof client.createResponsePlan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateResponsePlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createResponsePlan.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createResponsePlan.post>[0]
        options?: Parameters<typeof client.createResponsePlan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createResponsePlan.post>[0]
            options?: Parameters<typeof client.createResponsePlan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createResponsePlan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateTimelineEventKey() {
  return ['createTimelineEvent', '/createTimelineEvent', 'POST'] as const
}

export function usePostCreateTimelineEvent<
  TError = Exclude<Awaited<ReturnType<typeof client.createTimelineEvent.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createTimelineEvent.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createTimelineEvent.post>[0]
      options?: Parameters<typeof client.createTimelineEvent.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateTimelineEventKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createTimelineEvent.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createTimelineEvent.post>[0]
        options?: Parameters<typeof client.createTimelineEvent.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createTimelineEvent.post>[0]
            options?: Parameters<typeof client.createTimelineEvent.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createTimelineEvent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteIncidentRecordKey() {
  return ['deleteIncidentRecord', '/deleteIncidentRecord', 'POST'] as const
}

export function usePostDeleteIncidentRecord<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteIncidentRecord.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteIncidentRecord.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteIncidentRecord.post>[0]
      options?: Parameters<typeof client.deleteIncidentRecord.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteIncidentRecordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteIncidentRecord.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteIncidentRecord.post>[0]
        options?: Parameters<typeof client.deleteIncidentRecord.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteIncidentRecord.post>[0]
            options?: Parameters<typeof client.deleteIncidentRecord.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteIncidentRecord.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteReplicationSetArnKey() {
  return ['deleteReplicationSet#arn', '/deleteReplicationSet#arn', 'POST'] as const
}

export function usePostDeleteReplicationSetArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['deleteReplicationSet#arn']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['deleteReplicationSet#arn']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['deleteReplicationSet#arn']['post']>[0]
      options: Parameters<(typeof client)['deleteReplicationSet#arn']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteReplicationSetArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['deleteReplicationSet#arn']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['deleteReplicationSet#arn']['post']>[0]
        options: Parameters<(typeof client)['deleteReplicationSet#arn']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['deleteReplicationSet#arn']['post']>[0]
            options: Parameters<(typeof client)['deleteReplicationSet#arn']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['deleteReplicationSet#arn'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteResourcePolicyKey() {
  return ['deleteResourcePolicy', '/deleteResourcePolicy', 'POST'] as const
}

export function usePostDeleteResourcePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteResourcePolicy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteResourcePolicy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteResourcePolicy.post>[0]
      options?: Parameters<typeof client.deleteResourcePolicy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteResourcePolicy.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteResourcePolicy.post>[0]
        options?: Parameters<typeof client.deleteResourcePolicy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteResourcePolicy.post>[0]
            options?: Parameters<typeof client.deleteResourcePolicy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteResourcePolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteResponsePlanKey() {
  return ['deleteResponsePlan', '/deleteResponsePlan', 'POST'] as const
}

export function usePostDeleteResponsePlan<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteResponsePlan.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteResponsePlan.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteResponsePlan.post>[0]
      options?: Parameters<typeof client.deleteResponsePlan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteResponsePlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteResponsePlan.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteResponsePlan.post>[0]
        options?: Parameters<typeof client.deleteResponsePlan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteResponsePlan.post>[0]
            options?: Parameters<typeof client.deleteResponsePlan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteResponsePlan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteTimelineEventKey() {
  return ['deleteTimelineEvent', '/deleteTimelineEvent', 'POST'] as const
}

export function usePostDeleteTimelineEvent<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteTimelineEvent.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteTimelineEvent.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteTimelineEvent.post>[0]
      options?: Parameters<typeof client.deleteTimelineEvent.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteTimelineEventKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteTimelineEvent.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteTimelineEvent.post>[0]
        options?: Parameters<typeof client.deleteTimelineEvent.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteTimelineEvent.post>[0]
            options?: Parameters<typeof client.deleteTimelineEvent.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteTimelineEvent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetIncidentRecordArnKey(
  options: Parameters<(typeof client)['getIncidentRecord#arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getIncidentRecord#arn', '/getIncidentRecord#arn', keyArgs] as const
}

export function useGetGetIncidentRecordArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['getIncidentRecord#arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetIncidentRecordArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['getIncidentRecord#arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetIncidentRecordArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['getIncidentRecord#arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetIncidentRecordArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['getIncidentRecord#arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetReplicationSetArnKey(
  options: Parameters<(typeof client)['getReplicationSet#arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getReplicationSet#arn', '/getReplicationSet#arn', keyArgs] as const
}

export function useGetGetReplicationSetArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['getReplicationSet#arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetReplicationSetArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['getReplicationSet#arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetReplicationSetArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['getReplicationSet#arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetReplicationSetArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['getReplicationSet#arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetResourcePoliciesResourceArnKey() {
  return ['getResourcePolicies#resourceArn', '/getResourcePolicies#resourceArn', 'POST'] as const
}

export function usePostGetResourcePoliciesResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getResourcePolicies#resourceArn']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['getResourcePolicies#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['getResourcePolicies#resourceArn']['post']>[0]
      options: Parameters<(typeof client)['getResourcePolicies#resourceArn']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetResourcePoliciesResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['getResourcePolicies#resourceArn']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['getResourcePolicies#resourceArn']['post']>[0]
        options: Parameters<(typeof client)['getResourcePolicies#resourceArn']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['getResourcePolicies#resourceArn']['post']>[0]
            options: Parameters<(typeof client)['getResourcePolicies#resourceArn']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['getResourcePolicies#resourceArn'].post(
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

export function getGetGetResponsePlanArnKey(
  options: Parameters<(typeof client)['getResponsePlan#arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getResponsePlan#arn', '/getResponsePlan#arn', keyArgs] as const
}

export function useGetGetResponsePlanArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['getResponsePlan#arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetResponsePlanArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['getResponsePlan#arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetResponsePlanArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['getResponsePlan#arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetResponsePlanArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['getResponsePlan#arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetTimelineEventEventIdIncidentRecordArnKey(
  options: Parameters<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'getTimelineEvent#eventId&incidentRecordArn',
    '/getTimelineEvent#eventId&incidentRecordArn',
    keyArgs,
  ] as const
}

export function useGetGetTimelineEventEventIdIncidentRecordArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetTimelineEventEventIdIncidentRecordArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['getTimelineEvent#eventId&incidentRecordArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetTimelineEventEventIdIncidentRecordArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetTimelineEventEventIdIncidentRecordArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['getTimelineEvent#eventId&incidentRecordArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListIncidentRecordsKey() {
  return ['listIncidentRecords', '/listIncidentRecords', 'POST'] as const
}

export function usePostListIncidentRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.listIncidentRecords.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listIncidentRecords.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listIncidentRecords.post>[0]
      options?: Parameters<typeof client.listIncidentRecords.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListIncidentRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listIncidentRecords.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listIncidentRecords.post>[0]
        options?: Parameters<typeof client.listIncidentRecords.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listIncidentRecords.post>[0]
            options?: Parameters<typeof client.listIncidentRecords.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listIncidentRecords.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListRelatedItemsKey() {
  return ['listRelatedItems', '/listRelatedItems', 'POST'] as const
}

export function usePostListRelatedItems<
  TError = Exclude<Awaited<ReturnType<typeof client.listRelatedItems.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listRelatedItems.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listRelatedItems.post>[0]
      options?: Parameters<typeof client.listRelatedItems.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListRelatedItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listRelatedItems.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listRelatedItems.post>[0]
        options?: Parameters<typeof client.listRelatedItems.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listRelatedItems.post>[0]
            options?: Parameters<typeof client.listRelatedItems.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listRelatedItems.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListReplicationSetsKey() {
  return ['listReplicationSets', '/listReplicationSets', 'POST'] as const
}

export function usePostListReplicationSets<
  TError = Exclude<Awaited<ReturnType<typeof client.listReplicationSets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listReplicationSets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listReplicationSets.post>[0]
      options?: Parameters<typeof client.listReplicationSets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListReplicationSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listReplicationSets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listReplicationSets.post>[0]
        options?: Parameters<typeof client.listReplicationSets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listReplicationSets.post>[0]
            options?: Parameters<typeof client.listReplicationSets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listReplicationSets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListResponsePlansKey() {
  return ['listResponsePlans', '/listResponsePlans', 'POST'] as const
}

export function usePostListResponsePlans<
  TError = Exclude<Awaited<ReturnType<typeof client.listResponsePlans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listResponsePlans.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listResponsePlans.post>[0]
      options?: Parameters<typeof client.listResponsePlans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListResponsePlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listResponsePlans.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listResponsePlans.post>[0]
        options?: Parameters<typeof client.listResponsePlans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listResponsePlans.post>[0]
            options?: Parameters<typeof client.listResponsePlans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listResponsePlans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListTimelineEventsKey() {
  return ['listTimelineEvents', '/listTimelineEvents', 'POST'] as const
}

export function usePostListTimelineEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.listTimelineEvents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listTimelineEvents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listTimelineEvents.post>[0]
      options?: Parameters<typeof client.listTimelineEvents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTimelineEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listTimelineEvents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listTimelineEvents.post>[0]
        options?: Parameters<typeof client.listTimelineEvents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listTimelineEvents.post>[0]
            options?: Parameters<typeof client.listTimelineEvents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listTimelineEvents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPutResourcePolicyKey() {
  return ['putResourcePolicy', '/putResourcePolicy', 'POST'] as const
}

export function usePostPutResourcePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.putResourcePolicy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.putResourcePolicy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.putResourcePolicy.post>[0]
      options?: Parameters<typeof client.putResourcePolicy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPutResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.putResourcePolicy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.putResourcePolicy.post>[0]
        options?: Parameters<typeof client.putResourcePolicy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.putResourcePolicy.post>[0]
            options?: Parameters<typeof client.putResourcePolicy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.putResourcePolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartIncidentKey() {
  return ['startIncident', '/startIncident', 'POST'] as const
}

export function usePostStartIncident<
  TError = Exclude<Awaited<ReturnType<typeof client.startIncident.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.startIncident.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.startIncident.post>[0]
      options?: Parameters<typeof client.startIncident.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartIncidentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.startIncident.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.startIncident.post>[0]
        options?: Parameters<typeof client.startIncident.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.startIncident.post>[0]
            options?: Parameters<typeof client.startIncident.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.startIncident.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateDeletionProtectionKey() {
  return ['updateDeletionProtection', '/updateDeletionProtection', 'POST'] as const
}

export function usePostUpdateDeletionProtection<
  TError = Exclude<Awaited<ReturnType<typeof client.updateDeletionProtection.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.updateDeletionProtection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateDeletionProtection.post>[0]
      options?: Parameters<typeof client.updateDeletionProtection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateDeletionProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateDeletionProtection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateDeletionProtection.post>[0]
        options?: Parameters<typeof client.updateDeletionProtection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateDeletionProtection.post>[0]
            options?: Parameters<typeof client.updateDeletionProtection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateDeletionProtection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateIncidentRecordKey() {
  return ['updateIncidentRecord', '/updateIncidentRecord', 'POST'] as const
}

export function usePostUpdateIncidentRecord<
  TError = Exclude<Awaited<ReturnType<typeof client.updateIncidentRecord.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateIncidentRecord.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateIncidentRecord.post>[0]
      options?: Parameters<typeof client.updateIncidentRecord.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateIncidentRecordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateIncidentRecord.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateIncidentRecord.post>[0]
        options?: Parameters<typeof client.updateIncidentRecord.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateIncidentRecord.post>[0]
            options?: Parameters<typeof client.updateIncidentRecord.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateIncidentRecord.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateRelatedItemsKey() {
  return ['updateRelatedItems', '/updateRelatedItems', 'POST'] as const
}

export function usePostUpdateRelatedItems<
  TError = Exclude<Awaited<ReturnType<typeof client.updateRelatedItems.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateRelatedItems.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateRelatedItems.post>[0]
      options?: Parameters<typeof client.updateRelatedItems.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateRelatedItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.updateRelatedItems.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateRelatedItems.post>[0]
        options?: Parameters<typeof client.updateRelatedItems.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateRelatedItems.post>[0]
            options?: Parameters<typeof client.updateRelatedItems.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateRelatedItems.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateReplicationSetKey() {
  return ['updateReplicationSet', '/updateReplicationSet', 'POST'] as const
}

export function usePostUpdateReplicationSet<
  TError = Exclude<Awaited<ReturnType<typeof client.updateReplicationSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateReplicationSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateReplicationSet.post>[0]
      options?: Parameters<typeof client.updateReplicationSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateReplicationSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateReplicationSet.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateReplicationSet.post>[0]
        options?: Parameters<typeof client.updateReplicationSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateReplicationSet.post>[0]
            options?: Parameters<typeof client.updateReplicationSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateReplicationSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateResponsePlanKey() {
  return ['updateResponsePlan', '/updateResponsePlan', 'POST'] as const
}

export function usePostUpdateResponsePlan<
  TError = Exclude<Awaited<ReturnType<typeof client.updateResponsePlan.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateResponsePlan.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateResponsePlan.post>[0]
      options?: Parameters<typeof client.updateResponsePlan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateResponsePlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.updateResponsePlan.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateResponsePlan.post>[0]
        options?: Parameters<typeof client.updateResponsePlan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateResponsePlan.post>[0]
            options?: Parameters<typeof client.updateResponsePlan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateResponsePlan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateTimelineEventKey() {
  return ['updateTimelineEvent', '/updateTimelineEvent', 'POST'] as const
}

export function usePostUpdateTimelineEvent<
  TError = Exclude<Awaited<ReturnType<typeof client.updateTimelineEvent.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateTimelineEvent.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateTimelineEvent.post>[0]
      options?: Parameters<typeof client.updateTimelineEvent.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateTimelineEventKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.updateTimelineEvent.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateTimelineEvent.post>[0]
        options?: Parameters<typeof client.updateTimelineEvent.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateTimelineEvent.post>[0]
            options?: Parameters<typeof client.updateTimelineEvent.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateTimelineEvent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
