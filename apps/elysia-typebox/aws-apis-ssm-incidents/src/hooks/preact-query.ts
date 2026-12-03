import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getPostCreateReplicationSetMutationKey() {
  return ['createReplicationSet', '/createReplicationSet', 'POST'] as const
}

export function getPostCreateReplicationSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createReplicationSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createReplicationSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createReplicationSet.post>[0]
      options?: Parameters<typeof client.createReplicationSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateReplicationSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createReplicationSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateReplicationSet<
  TError = Exclude<Awaited<ReturnType<typeof client.createReplicationSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.createReplicationSet.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.createReplicationSet.post>[0]
          options?: Parameters<typeof client.createReplicationSet.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreateReplicationSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreateResponsePlanMutationKey() {
  return ['createResponsePlan', '/createResponsePlan', 'POST'] as const
}

export function getPostCreateResponsePlanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createResponsePlan.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createResponsePlan.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createResponsePlan.post>[0]
      options?: Parameters<typeof client.createResponsePlan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateResponsePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createResponsePlan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateResponsePlan<
  TError = Exclude<Awaited<ReturnType<typeof client.createResponsePlan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.createResponsePlan.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.createResponsePlan.post>[0]
          options?: Parameters<typeof client.createResponsePlan.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreateResponsePlanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreateTimelineEventMutationKey() {
  return ['createTimelineEvent', '/createTimelineEvent', 'POST'] as const
}

export function getPostCreateTimelineEventMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createTimelineEvent.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createTimelineEvent.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createTimelineEvent.post>[0]
      options?: Parameters<typeof client.createTimelineEvent.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateTimelineEventMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createTimelineEvent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateTimelineEvent<
  TError = Exclude<Awaited<ReturnType<typeof client.createTimelineEvent.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.createTimelineEvent.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.createTimelineEvent.post>[0]
          options?: Parameters<typeof client.createTimelineEvent.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreateTimelineEventMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteIncidentRecordMutationKey() {
  return ['deleteIncidentRecord', '/deleteIncidentRecord', 'POST'] as const
}

export function getPostDeleteIncidentRecordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteIncidentRecord.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteIncidentRecord.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteIncidentRecord.post>[0]
      options?: Parameters<typeof client.deleteIncidentRecord.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteIncidentRecordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteIncidentRecord.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteIncidentRecord<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteIncidentRecord.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.deleteIncidentRecord.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.deleteIncidentRecord.post>[0]
          options?: Parameters<typeof client.deleteIncidentRecord.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeleteIncidentRecordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteReplicationSetArnMutationKey() {
  return ['deleteReplicationSet#arn', '/deleteReplicationSet#arn', 'POST'] as const
}

export function getPostDeleteReplicationSetArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['deleteReplicationSet#arn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['deleteReplicationSet#arn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['deleteReplicationSet#arn']['post']>[0]
      options: Parameters<(typeof client)['deleteReplicationSet#arn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteReplicationSetArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['deleteReplicationSet#arn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteReplicationSetArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['deleteReplicationSet#arn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['deleteReplicationSet#arn']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['deleteReplicationSet#arn']['post']>[0]
          options: Parameters<(typeof client)['deleteReplicationSet#arn']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeleteReplicationSetArnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteResourcePolicyMutationKey() {
  return ['deleteResourcePolicy', '/deleteResourcePolicy', 'POST'] as const
}

export function getPostDeleteResourcePolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteResourcePolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteResourcePolicy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteResourcePolicy.post>[0]
      options?: Parameters<typeof client.deleteResourcePolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteResourcePolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteResourcePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteResourcePolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.deleteResourcePolicy.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.deleteResourcePolicy.post>[0]
          options?: Parameters<typeof client.deleteResourcePolicy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeleteResourcePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteResponsePlanMutationKey() {
  return ['deleteResponsePlan', '/deleteResponsePlan', 'POST'] as const
}

export function getPostDeleteResponsePlanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteResponsePlan.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteResponsePlan.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteResponsePlan.post>[0]
      options?: Parameters<typeof client.deleteResponsePlan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteResponsePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteResponsePlan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteResponsePlan<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteResponsePlan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.deleteResponsePlan.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.deleteResponsePlan.post>[0]
          options?: Parameters<typeof client.deleteResponsePlan.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeleteResponsePlanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteTimelineEventMutationKey() {
  return ['deleteTimelineEvent', '/deleteTimelineEvent', 'POST'] as const
}

export function getPostDeleteTimelineEventMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteTimelineEvent.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteTimelineEvent.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteTimelineEvent.post>[0]
      options?: Parameters<typeof client.deleteTimelineEvent.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteTimelineEventMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteTimelineEvent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteTimelineEvent<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteTimelineEvent.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.deleteTimelineEvent.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.deleteTimelineEvent.post>[0]
          options?: Parameters<typeof client.deleteTimelineEvent.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeleteTimelineEventMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetIncidentRecordArnQueryKey(
  options: Parameters<(typeof client)['getIncidentRecord#arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getIncidentRecord#arn', '/getIncidentRecord#arn', keyArgs] as const
}

export function getGetIncidentRecordArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['getIncidentRecord#arn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetIncidentRecordArnQueryKey>
  >({
    queryKey: getGetIncidentRecordArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['getIncidentRecord#arn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetIncidentRecordArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetIncidentRecordArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['getIncidentRecord#arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetIncidentRecordArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetIncidentRecordArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['getIncidentRecord#arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetIncidentRecordArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['getIncidentRecord#arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetIncidentRecordArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetReplicationSetArnQueryKey(
  options: Parameters<(typeof client)['getReplicationSet#arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getReplicationSet#arn', '/getReplicationSet#arn', keyArgs] as const
}

export function getGetReplicationSetArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['getReplicationSet#arn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetReplicationSetArnQueryKey>
  >({
    queryKey: getGetReplicationSetArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['getReplicationSet#arn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetReplicationSetArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetReplicationSetArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['getReplicationSet#arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetReplicationSetArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetReplicationSetArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['getReplicationSet#arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetReplicationSetArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['getReplicationSet#arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetReplicationSetArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGetResourcePoliciesResourceArnMutationKey() {
  return ['getResourcePolicies#resourceArn', '/getResourcePolicies#resourceArn', 'POST'] as const
}

export function getPostGetResourcePoliciesResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getResourcePolicies#resourceArn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['getResourcePolicies#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['getResourcePolicies#resourceArn']['post']>[0]
      options: Parameters<(typeof client)['getResourcePolicies#resourceArn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetResourcePoliciesResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['getResourcePolicies#resourceArn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetResourcePoliciesResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getResourcePolicies#resourceArn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['getResourcePolicies#resourceArn']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['getResourcePolicies#resourceArn']['post']>[0]
          options: Parameters<(typeof client)['getResourcePolicies#resourceArn']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetResourcePoliciesResourceArnMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetResponsePlanArnQueryKey(
  options: Parameters<(typeof client)['getResponsePlan#arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getResponsePlan#arn', '/getResponsePlan#arn', keyArgs] as const
}

export function getGetResponsePlanArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['getResponsePlan#arn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetResponsePlanArnQueryKey>
  >({
    queryKey: getGetResponsePlanArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['getResponsePlan#arn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetResponsePlanArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetResponsePlanArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['getResponsePlan#arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetResponsePlanArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetResponsePlanArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['getResponsePlan#arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetResponsePlanArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['getResponsePlan#arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetResponsePlanArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetTimelineEventEventIdIncidentRecordArnQueryKey(
  options: Parameters<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'getTimelineEvent#eventId&incidentRecordArn',
    '/getTimelineEvent#eventId&incidentRecordArn',
    keyArgs,
  ] as const
}

export function getGetTimelineEventEventIdIncidentRecordArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetTimelineEventEventIdIncidentRecordArnQueryKey>
  >({
    queryKey: getGetTimelineEventEventIdIncidentRecordArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['getTimelineEvent#eventId&incidentRecordArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetTimelineEventEventIdIncidentRecordArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetTimelineEventEventIdIncidentRecordArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetTimelineEventEventIdIncidentRecordArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetTimelineEventEventIdIncidentRecordArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetTimelineEventEventIdIncidentRecordArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['getTimelineEvent#eventId&incidentRecordArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetTimelineEventEventIdIncidentRecordArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostListIncidentRecordsMutationKey() {
  return ['listIncidentRecords', '/listIncidentRecords', 'POST'] as const
}

export function getPostListIncidentRecordsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listIncidentRecords.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listIncidentRecords.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listIncidentRecords.post>[0]
      options?: Parameters<typeof client.listIncidentRecords.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListIncidentRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listIncidentRecords.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListIncidentRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.listIncidentRecords.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.listIncidentRecords.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.listIncidentRecords.post>[0]
          options?: Parameters<typeof client.listIncidentRecords.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListIncidentRecordsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListRelatedItemsMutationKey() {
  return ['listRelatedItems', '/listRelatedItems', 'POST'] as const
}

export function getPostListRelatedItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listRelatedItems.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listRelatedItems.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listRelatedItems.post>[0]
      options?: Parameters<typeof client.listRelatedItems.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListRelatedItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listRelatedItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListRelatedItems<
  TError = Exclude<Awaited<ReturnType<typeof client.listRelatedItems.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.listRelatedItems.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.listRelatedItems.post>[0]
          options?: Parameters<typeof client.listRelatedItems.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListRelatedItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListReplicationSetsMutationKey() {
  return ['listReplicationSets', '/listReplicationSets', 'POST'] as const
}

export function getPostListReplicationSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listReplicationSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listReplicationSets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listReplicationSets.post>[0]
      options?: Parameters<typeof client.listReplicationSets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListReplicationSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listReplicationSets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListReplicationSets<
  TError = Exclude<Awaited<ReturnType<typeof client.listReplicationSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.listReplicationSets.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.listReplicationSets.post>[0]
          options?: Parameters<typeof client.listReplicationSets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListReplicationSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListResponsePlansMutationKey() {
  return ['listResponsePlans', '/listResponsePlans', 'POST'] as const
}

export function getPostListResponsePlansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listResponsePlans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listResponsePlans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listResponsePlans.post>[0]
      options?: Parameters<typeof client.listResponsePlans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListResponsePlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listResponsePlans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListResponsePlans<
  TError = Exclude<Awaited<ReturnType<typeof client.listResponsePlans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.listResponsePlans.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.listResponsePlans.post>[0]
          options?: Parameters<typeof client.listResponsePlans.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListResponsePlansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListTimelineEventsMutationKey() {
  return ['listTimelineEvents', '/listTimelineEvents', 'POST'] as const
}

export function getPostListTimelineEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listTimelineEvents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listTimelineEvents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listTimelineEvents.post>[0]
      options?: Parameters<typeof client.listTimelineEvents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTimelineEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listTimelineEvents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListTimelineEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.listTimelineEvents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.listTimelineEvents.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.listTimelineEvents.post>[0]
          options?: Parameters<typeof client.listTimelineEvents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListTimelineEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPutResourcePolicyMutationKey() {
  return ['putResourcePolicy', '/putResourcePolicy', 'POST'] as const
}

export function getPostPutResourcePolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.putResourcePolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.putResourcePolicy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.putResourcePolicy.post>[0]
      options?: Parameters<typeof client.putResourcePolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPutResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.putResourcePolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPutResourcePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.putResourcePolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.putResourcePolicy.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.putResourcePolicy.post>[0]
          options?: Parameters<typeof client.putResourcePolicy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPutResourcePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStartIncidentMutationKey() {
  return ['startIncident', '/startIncident', 'POST'] as const
}

export function getPostStartIncidentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.startIncident.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.startIncident.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.startIncident.post>[0]
      options?: Parameters<typeof client.startIncident.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartIncidentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.startIncident.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStartIncident<
  TError = Exclude<Awaited<ReturnType<typeof client.startIncident.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.startIncident.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.startIncident.post>[0]
          options?: Parameters<typeof client.startIncident.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStartIncidentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateDeletionProtectionMutationKey() {
  return ['updateDeletionProtection', '/updateDeletionProtection', 'POST'] as const
}

export function getPostUpdateDeletionProtectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateDeletionProtection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateDeletionProtection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateDeletionProtection.post>[0]
      options?: Parameters<typeof client.updateDeletionProtection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateDeletionProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateDeletionProtection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateDeletionProtection<
  TError = Exclude<Awaited<ReturnType<typeof client.updateDeletionProtection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.updateDeletionProtection.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.updateDeletionProtection.post>[0]
          options?: Parameters<typeof client.updateDeletionProtection.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateDeletionProtectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateIncidentRecordMutationKey() {
  return ['updateIncidentRecord', '/updateIncidentRecord', 'POST'] as const
}

export function getPostUpdateIncidentRecordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateIncidentRecord.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateIncidentRecord.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateIncidentRecord.post>[0]
      options?: Parameters<typeof client.updateIncidentRecord.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateIncidentRecordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateIncidentRecord.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateIncidentRecord<
  TError = Exclude<Awaited<ReturnType<typeof client.updateIncidentRecord.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.updateIncidentRecord.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.updateIncidentRecord.post>[0]
          options?: Parameters<typeof client.updateIncidentRecord.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateIncidentRecordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateRelatedItemsMutationKey() {
  return ['updateRelatedItems', '/updateRelatedItems', 'POST'] as const
}

export function getPostUpdateRelatedItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateRelatedItems.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateRelatedItems.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateRelatedItems.post>[0]
      options?: Parameters<typeof client.updateRelatedItems.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateRelatedItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateRelatedItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateRelatedItems<
  TError = Exclude<Awaited<ReturnType<typeof client.updateRelatedItems.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.updateRelatedItems.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.updateRelatedItems.post>[0]
          options?: Parameters<typeof client.updateRelatedItems.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateRelatedItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateReplicationSetMutationKey() {
  return ['updateReplicationSet', '/updateReplicationSet', 'POST'] as const
}

export function getPostUpdateReplicationSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateReplicationSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateReplicationSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateReplicationSet.post>[0]
      options?: Parameters<typeof client.updateReplicationSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateReplicationSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateReplicationSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateReplicationSet<
  TError = Exclude<Awaited<ReturnType<typeof client.updateReplicationSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.updateReplicationSet.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.updateReplicationSet.post>[0]
          options?: Parameters<typeof client.updateReplicationSet.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateReplicationSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateResponsePlanMutationKey() {
  return ['updateResponsePlan', '/updateResponsePlan', 'POST'] as const
}

export function getPostUpdateResponsePlanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateResponsePlan.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateResponsePlan.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateResponsePlan.post>[0]
      options?: Parameters<typeof client.updateResponsePlan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateResponsePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateResponsePlan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateResponsePlan<
  TError = Exclude<Awaited<ReturnType<typeof client.updateResponsePlan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.updateResponsePlan.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.updateResponsePlan.post>[0]
          options?: Parameters<typeof client.updateResponsePlan.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateResponsePlanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateTimelineEventMutationKey() {
  return ['updateTimelineEvent', '/updateTimelineEvent', 'POST'] as const
}

export function getPostUpdateTimelineEventMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateTimelineEvent.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateTimelineEvent.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateTimelineEvent.post>[0]
      options?: Parameters<typeof client.updateTimelineEvent.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateTimelineEventMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateTimelineEvent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateTimelineEvent<
  TError = Exclude<Awaited<ReturnType<typeof client.updateTimelineEvent.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.updateTimelineEvent.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.updateTimelineEvent.post>[0]
          options?: Parameters<typeof client.updateTimelineEvent.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateTimelineEventMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
