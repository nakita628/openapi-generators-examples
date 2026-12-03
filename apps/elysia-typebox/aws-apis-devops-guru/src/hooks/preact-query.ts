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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAnomaliesKey() {
  return ['anomalies'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getCostEstimationKey() {
  return ['cost-estimation'] as const
}

export function getEventSourcesKey() {
  return ['event-sources'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFeedbackKey() {
  return ['feedback'] as const
}

export function getInsightsKey() {
  return ['insights'] as const
}

export function getListLogAnomaliesKey() {
  return ['list-log-anomalies'] as const
}

export function getMonitoredResourcesKey() {
  return ['monitoredResources'] as const
}

export function getOrganizationKey() {
  return ['organization'] as const
}

export function getRecommendationsKey() {
  return ['recommendations'] as const
}

export function getResourceCollectionsKey() {
  return ['resource-collections'] as const
}

export function getServiceIntegrationsKey() {
  return ['service-integrations'] as const
}

export function getPutChannelsMutationKey() {
  return ['channels', '/channels', 'PUT'] as const
}

export function getPutChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.put>[0]
      options?: Parameters<typeof client.channels.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channels.put>[0]
          options?: Parameters<typeof client.channels.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsMutationKey() {
  return ['channels', '/channels', 'POST'] as const
}

export function getPostChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.post>[0]
      options?: Parameters<typeof client.channels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channels.post>[0]
          options?: Parameters<typeof client.channels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInsightsIdQueryKey(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{Id}', params, keyArgs] as const
}

export function getInsightsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsIdQueryKey>
  >({
    queryKey: getInsightsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .insights(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInsightsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInsightsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInsightsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInsightsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteInsightsIdMutationKey() {
  return ['insights', '/insights/{Id}', 'DELETE'] as const
}

export function getDeleteInsightsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.insights>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.insights>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.insights>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInsightsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.insights(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInsightsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.insights>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.insights>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInsightsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsHealthQueryKey() {
  return ['accounts', '/accounts/health'] as const
}

export function getAccountsHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.health.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsHealthQueryKey>
  >({
    queryKey: getAccountsHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsHealth<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsHealth<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountsOverviewMutationKey() {
  return ['accounts', '/accounts/overview', 'POST'] as const
}

export function getPostAccountsOverviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.overview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.overview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.overview.post>[0]
      options?: Parameters<typeof client.accounts.overview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsOverviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.overview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsOverview<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.overview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.overview.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.overview.post>[0]
          options?: Parameters<typeof client.accounts.overview.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsOverviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnomaliesIdQueryKey(
  params: Parameters<typeof client.anomalies>[0],
  options?: Parameters<ReturnType<typeof client.anomalies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anomalies', '/anomalies/{Id}', params, keyArgs] as const
}

export function getAnomaliesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.anomalies>[0],
  options?: Parameters<ReturnType<typeof client.anomalies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnomaliesIdQueryKey>
  >({
    queryKey: getAnomaliesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anomalies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnomaliesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.anomalies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnomaliesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anomalies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnomaliesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnomaliesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.anomalies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnomaliesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anomalies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnomaliesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutEventSourcesMutationKey() {
  return ['event-sources', '/event-sources', 'PUT'] as const
}

export function getPutEventSourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['event-sources']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['event-sources']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['event-sources']['put']>[0]
      options?: Parameters<(typeof client)['event-sources']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEventSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['event-sources'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEventSources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['event-sources']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['event-sources']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['event-sources']['put']>[0]
          options?: Parameters<(typeof client)['event-sources']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEventSourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEventSourcesMutationKey() {
  return ['event-sources', '/event-sources', 'POST'] as const
}

export function getPostEventSourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['event-sources']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['event-sources']['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['event-sources']['post']>[0]
      options?: Parameters<(typeof client)['event-sources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['event-sources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventSources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['event-sources']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['event-sources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['event-sources']['post']>[0]
          options?: Parameters<(typeof client)['event-sources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventSourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutFeedbackMutationKey() {
  return ['feedback', '/feedback', 'PUT'] as const
}

export function getPutFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.feedback.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.feedback.put>[0]
      options?: Parameters<typeof client.feedback.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feedback.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.feedback.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.feedback.put>[0]
          options?: Parameters<typeof client.feedback.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFeedbackMutationKey() {
  return ['feedback', '/feedback', 'POST'] as const
}

export function getPostFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.feedback.post>[0]
      options?: Parameters<typeof client.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.feedback.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.feedback.post>[0]
          options?: Parameters<typeof client.feedback.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrganizationHealthMutationKey() {
  return ['organization', '/organization/health', 'POST'] as const
}

export function getPostOrganizationHealthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.health.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organization.health.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organization.health.post>[0]
      options?: Parameters<typeof client.organization.health.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationHealthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.health.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.health.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.health.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organization.health.post>[0]
          options?: Parameters<typeof client.organization.health.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationHealthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrganizationOverviewMutationKey() {
  return ['organization', '/organization/overview', 'POST'] as const
}

export function getPostOrganizationOverviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.overview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organization.overview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organization.overview.post>[0]
      options?: Parameters<typeof client.organization.overview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationOverviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.overview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationOverview<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.overview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.overview.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organization.overview.post>[0]
          options?: Parameters<typeof client.organization.overview.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationOverviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrganizationHealthResourceCollectionMutationKey() {
  return ['organization', '/organization/health/resource-collection', 'POST'] as const
}

export function getPostOrganizationHealthResourceCollectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.organization.health)['resource-collection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.organization.health)['resource-collection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.organization.health)['resource-collection']['post']>[0]
      options?: Parameters<(typeof client.organization.health)['resource-collection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationHealthResourceCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.health['resource-collection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationHealthResourceCollection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.organization.health)['resource-collection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.organization.health)['resource-collection']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.organization.health)['resource-collection']['post']>[0]
          options?: Parameters<
            (typeof client.organization.health)['resource-collection']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationHealthResourceCollectionMutationOptions<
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

export function getAccountsHealthResourceCollectionResourceCollectionTypeQueryKey(
  params: Parameters<(typeof client.accounts.health)['resource-collection']>[0],
  options?: Parameters<
    ReturnType<(typeof client.accounts.health)['resource-collection']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/health/resource-collection/{ResourceCollectionType}',
    params,
    keyArgs,
  ] as const
}

export function getAccountsHealthResourceCollectionResourceCollectionTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounts.health)['resource-collection']>[0],
  options?: Parameters<
    ReturnType<(typeof client.accounts.health)['resource-collection']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsHealthResourceCollectionResourceCollectionTypeQueryKey>
  >({
    queryKey: getAccountsHealthResourceCollectionResourceCollectionTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.health['resource-collection'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsHealthResourceCollectionResourceCollectionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounts.health)['resource-collection']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsHealthResourceCollectionResourceCollectionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.accounts.health)['resource-collection']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsHealthResourceCollectionResourceCollectionTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsHealthResourceCollectionResourceCollectionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounts.health)['resource-collection']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsHealthResourceCollectionResourceCollectionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.accounts.health)['resource-collection']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsHealthResourceCollectionResourceCollectionTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServiceIntegrationsQueryKey() {
  return ['service-integrations', '/service-integrations'] as const
}

export function getServiceIntegrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['service-integrations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['service-integrations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['service-integrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceIntegrationsQueryKey>
  >({
    queryKey: getServiceIntegrationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['service-integrations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServiceIntegrations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['service-integrations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-integrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-integrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceIntegrations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['service-integrations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-integrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-integrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutServiceIntegrationsMutationKey() {
  return ['service-integrations', '/service-integrations', 'PUT'] as const
}

export function getPutServiceIntegrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['service-integrations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['service-integrations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['service-integrations']['put']>[0]
      options?: Parameters<(typeof client)['service-integrations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServiceIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['service-integrations'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServiceIntegrations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['service-integrations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-integrations']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['service-integrations']['put']>[0]
          options?: Parameters<(typeof client)['service-integrations']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServiceIntegrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCostEstimationQueryKey(
  options?: Parameters<(typeof client)['cost-estimation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cost-estimation', '/cost-estimation', keyArgs] as const
}

export function getCostEstimationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['cost-estimation']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCostEstimationQueryKey>
  >({
    queryKey: getCostEstimationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cost-estimation'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCostEstimation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCostEstimationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cost-estimation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCostEstimationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCostEstimation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCostEstimationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cost-estimation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCostEstimationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCostEstimationMutationKey() {
  return ['cost-estimation', '/cost-estimation', 'PUT'] as const
}

export function getPutCostEstimationMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cost-estimation']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cost-estimation']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['cost-estimation']['put']>[0]
      options?: Parameters<(typeof client)['cost-estimation']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCostEstimationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cost-estimation'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCostEstimation<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cost-estimation']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cost-estimation']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['cost-estimation']['put']>[0]
          options?: Parameters<(typeof client)['cost-estimation']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCostEstimationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourceCollectionsResourceCollectionTypeQueryKey(
  params: Parameters<(typeof client)['resource-collections']>[0],
  options?: Parameters<ReturnType<(typeof client)['resource-collections']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'resource-collections',
    '/resource-collections/{ResourceCollectionType}',
    params,
    keyArgs,
  ] as const
}

export function getResourceCollectionsResourceCollectionTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['resource-collections']>[0],
  options?: Parameters<ReturnType<(typeof client)['resource-collections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourceCollectionsResourceCollectionTypeQueryKey>
  >({
    queryKey: getResourceCollectionsResourceCollectionTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['resource-collections'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourceCollectionsResourceCollectionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['resource-collections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourceCollectionsResourceCollectionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['resource-collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourceCollectionsResourceCollectionTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourceCollectionsResourceCollectionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['resource-collections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourceCollectionsResourceCollectionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['resource-collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourceCollectionsResourceCollectionTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAnomaliesInsightInsightIdMutationKey() {
  return ['anomalies', '/anomalies/insight/{InsightId}', 'POST'] as const
}

export function getPostAnomaliesInsightInsightIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anomalies.insight>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.anomalies.insight>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anomalies.insight>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.anomalies.insight>['post']>[0]
      options?: Parameters<ReturnType<typeof client.anomalies.insight>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnomaliesInsightInsightIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anomalies.insight(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnomaliesInsightInsightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anomalies.insight>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anomalies.insight>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anomalies.insight>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.anomalies.insight>['post']>[0]
          options?: Parameters<ReturnType<typeof client.anomalies.insight>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnomaliesInsightInsightIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListLogAnomaliesMutationKey() {
  return ['list-log-anomalies', '/list-log-anomalies', 'POST'] as const
}

export function getPostListLogAnomaliesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['list-log-anomalies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['list-log-anomalies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['list-log-anomalies']['post']>[0]
      options?: Parameters<(typeof client)['list-log-anomalies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListLogAnomaliesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['list-log-anomalies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListLogAnomalies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['list-log-anomalies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['list-log-anomalies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['list-log-anomalies']['post']>[0]
          options?: Parameters<(typeof client)['list-log-anomalies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListLogAnomaliesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEventsMutationKey() {
  return ['events', '/events', 'POST'] as const
}

export function getPostEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.post>[0]
      options?: Parameters<typeof client.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.post>[0]
          options?: Parameters<typeof client.events.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInsightsMutationKey() {
  return ['insights', '/insights', 'POST'] as const
}

export function getPostInsightsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.insights.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.insights.post>[0]
      options?: Parameters<typeof client.insights.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.insights.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.insights.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.insights.post>[0]
          options?: Parameters<typeof client.insights.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInsightsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMonitoredResourcesMutationKey() {
  return ['monitoredResources', '/monitoredResources', 'POST'] as const
}

export function getPostMonitoredResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.monitoredResources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.monitoredResources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.monitoredResources.post>[0]
      options?: Parameters<typeof client.monitoredResources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitoredResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitoredResources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitoredResources<
  TError = Exclude<Awaited<ReturnType<typeof client.monitoredResources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.monitoredResources.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.monitoredResources.post>[0]
          options?: Parameters<typeof client.monitoredResources.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMonitoredResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrganizationInsightsMutationKey() {
  return ['organization', '/organization/insights', 'POST'] as const
}

export function getPostOrganizationInsightsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.insights.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organization.insights.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organization.insights.post>[0]
      options?: Parameters<typeof client.organization.insights.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationInsightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.insights.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.insights.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.insights.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organization.insights.post>[0]
          options?: Parameters<typeof client.organization.insights.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationInsightsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRecommendationsMutationKey() {
  return ['recommendations', '/recommendations', 'POST'] as const
}

export function getPostRecommendationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recommendations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recommendations.post>[0]
      options?: Parameters<typeof client.recommendations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recommendations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecommendations<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.recommendations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.recommendations.post>[0]
          options?: Parameters<typeof client.recommendations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecommendationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChannelsIdMutationKey() {
  return ['channels', '/channels/{Id}', 'DELETE'] as const
}

export function getDeleteChannelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChannelsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInsightsSearchMutationKey() {
  return ['insights', '/insights/search', 'POST'] as const
}

export function getPostInsightsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.insights.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.insights.search.post>[0]
      options?: Parameters<typeof client.insights.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsightsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.insights.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInsightsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.insights.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.insights.search.post>[0]
          options?: Parameters<typeof client.insights.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInsightsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrganizationInsightsSearchMutationKey() {
  return ['organization', '/organization/insights/search', 'POST'] as const
}

export function getPostOrganizationInsightsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.insights.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization.insights.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.organization.insights.search.post>[0]
      options?: Parameters<typeof client.organization.insights.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationInsightsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.insights.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationInsightsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.insights.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.insights.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organization.insights.search.post>[0]
          options?: Parameters<typeof client.organization.insights.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationInsightsSearchMutationOptions<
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

export function getPutResourceCollectionsMutationKey() {
  return ['resource-collections', '/resource-collections', 'PUT'] as const
}

export function getPutResourceCollectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['resource-collections']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['resource-collections']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['resource-collections']['put']>[0]
      options?: Parameters<(typeof client)['resource-collections']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutResourceCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['resource-collections'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutResourceCollections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['resource-collections']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['resource-collections']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['resource-collections']['put']>[0]
          options?: Parameters<(typeof client)['resource-collections']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutResourceCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
