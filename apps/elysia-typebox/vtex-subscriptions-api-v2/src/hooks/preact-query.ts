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

export function getReportKey() {
  return ['report'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getSubscriptionsGroupKey() {
  return ['subscriptions-group'] as const
}

export function getReportReportStatusReportIdQueryKey(
  params: Parameters<typeof client.report.reportStatus>[0],
) {
  return ['report', '/report/reportStatus/{reportId}', params] as const
}

export function getReportReportStatusReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.reportStatus>[0],
  options: Parameters<ReturnType<typeof client.report.reportStatus>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportReportStatusReportIdQueryKey>
  >({
    queryKey: getReportReportStatusReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .reportStatus(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportReportStatusReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.reportStatus>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportReportStatusReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.report.reportStatus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReportReportStatusReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportReportStatusReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.reportStatus>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportReportStatusReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.report.reportStatus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReportReportStatusReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReportSubscriptionsByDateQueryKey(
  options: Parameters<typeof client.report.subscriptionsByDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/subscriptionsByDate', keyArgs] as const
}

export function getReportSubscriptionsByDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.report.subscriptionsByDate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportSubscriptionsByDateQueryKey>
  >({
    queryKey: getReportSubscriptionsByDateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.subscriptionsByDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportSubscriptionsByDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportSubscriptionsByDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsByDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportSubscriptionsByDateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportSubscriptionsByDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportSubscriptionsByDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsByDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportSubscriptionsByDateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportSubscriptionsByStatusQueryKey(
  options: Parameters<typeof client.report.subscriptionsByStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/subscriptionsByStatus', keyArgs] as const
}

export function getReportSubscriptionsByStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.report.subscriptionsByStatus.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportSubscriptionsByStatusQueryKey>
  >({
    queryKey: getReportSubscriptionsByStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.subscriptionsByStatus.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportSubscriptionsByStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportSubscriptionsByStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsByStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReportSubscriptionsByStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportSubscriptionsByStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportSubscriptionsByStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsByStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReportSubscriptionsByStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReportSubscriptionsOrderByDateQueryKey(
  options: Parameters<typeof client.report.subscriptionsOrderByDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/subscriptionsOrderByDate', keyArgs] as const
}

export function getReportSubscriptionsOrderByDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.report.subscriptionsOrderByDate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportSubscriptionsOrderByDateQueryKey>
  >({
    queryKey: getReportSubscriptionsOrderByDateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.subscriptionsOrderByDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportSubscriptionsOrderByDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportSubscriptionsOrderByDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsOrderByDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReportSubscriptionsOrderByDateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportSubscriptionsOrderByDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportSubscriptionsOrderByDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsOrderByDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReportSubscriptionsOrderByDateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReportSubscriptionsScheduledQueryKey(
  options: Parameters<typeof client.report.subscriptionsScheduled.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/subscriptionsScheduled', keyArgs] as const
}

export function getReportSubscriptionsScheduledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.report.subscriptionsScheduled.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportSubscriptionsScheduledQueryKey>
  >({
    queryKey: getReportSubscriptionsScheduledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.subscriptionsScheduled.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportSubscriptionsScheduled<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportSubscriptionsScheduledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsScheduled.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReportSubscriptionsScheduledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportSubscriptionsScheduled<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportSubscriptionsScheduledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsScheduled.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReportSubscriptionsScheduledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReportSubscriptionsUpdatedQueryKey(
  options: Parameters<typeof client.report.subscriptionsUpdated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/subscriptionsUpdated', keyArgs] as const
}

export function getReportSubscriptionsUpdatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.report.subscriptionsUpdated.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportSubscriptionsUpdatedQueryKey>
  >({
    queryKey: getReportSubscriptionsUpdatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.subscriptionsUpdated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportSubscriptionsUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportSubscriptionsUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsUpdated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportSubscriptionsUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportSubscriptionsUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportSubscriptionsUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsUpdated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportSubscriptionsUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsQueryKey() {
  return ['settings', '/settings'] as const
}

export function getSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(options: Parameters<typeof client.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsQueryKey>
  >({
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsMutationKey() {
  return ['settings', '/settings', 'POST'] as const
}

export function getPostSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.post>[0]
      options: Parameters<typeof client.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.post>[0]
          options: Parameters<typeof client.settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsQueryKey(options: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
}

export function getSubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(options: Parameters<typeof client.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsQueryKey>
  >({
    queryKey: getSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubscriptionsGroupQueryKey() {
  return ['subscriptions-group', '/subscriptions-group'] as const
}

export function getSubscriptionsGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['subscriptions-group']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupQueryKey>
  >({
    queryKey: getSubscriptionsGroupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['subscriptions-group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSubscriptionsGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['subscriptions-group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSubscriptionsGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubscriptionsGroupListQueryKey() {
  return ['subscriptions-group', '/subscriptions-group/list'] as const
}

export function getSubscriptionsGroupListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['subscriptions-group']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupListQueryKey>
  >({
    queryKey: getSubscriptionsGroupListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group'].list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroupList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['subscriptions-group']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSubscriptionsGroupListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroupList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['subscriptions-group']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSubscriptionsGroupListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubscriptionsGroupNextPurchaseDateStrQueryKey(
  params: Parameters<(typeof client)['subscriptions-group']['nextPurchase']>[0],
) {
  return ['subscriptions-group', '/subscriptions-group/nextPurchase/{dateStr}', params] as const
}

export function getSubscriptionsGroupNextPurchaseDateStrQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']['nextPurchase']>[0],
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupNextPurchaseDateStrQueryKey>
  >({
    queryKey: getSubscriptionsGroupNextPurchaseDateStrQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group']
        .nextPurchase(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroupNextPurchaseDateStr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']['nextPurchase']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupNextPurchaseDateStrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsGroupNextPurchaseDateStrQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroupNextPurchaseDateStr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']['nextPurchase']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupNextPurchaseDateStrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsGroupNextPurchaseDateStrQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsGroupSimulateGroupIdQueryKey(
  params: Parameters<(typeof client)['subscriptions-group']['simulate']>[0],
) {
  return ['subscriptions-group', '/subscriptions-group/simulate/{groupId}', params] as const
}

export function getSubscriptionsGroupSimulateGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']['simulate']>[0],
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupSimulateGroupIdQueryKey>
  >({
    queryKey: getSubscriptionsGroupSimulateGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group']
        .simulate(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroupSimulateGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']['simulate']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupSimulateGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsGroupSimulateGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroupSimulateGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']['simulate']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupSimulateGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsGroupSimulateGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdQueryKey(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
) {
  return ['subscriptions-group', '/subscriptions-group/{groupId}', params] as const
}

export function getSubscriptionsGroupGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupGroupIdQueryKey>
  >({
    queryKey: getSubscriptionsGroupGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroupGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsGroupGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroupGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsGroupGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchSubscriptionsGroupGroupIdMutationKey() {
  return ['subscriptions-group', '/subscriptions-group/{groupId}', 'PATCH'] as const
}

export function getPatchSubscriptionsGroupGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['subscriptions-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['subscriptions-group']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['subscriptions-group']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSubscriptionsGroupGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscriptions-group'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSubscriptionsGroupGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['subscriptions-group']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['subscriptions-group']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSubscriptionsGroupGroupIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSubscriptionsGroupGroupIdAdditemMutationKey() {
  return ['subscriptions-group', '/subscriptions-group/{groupId}/additem', 'POST'] as const
}

export function getPostSubscriptionsGroupGroupIdAdditemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['additem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['subscriptions-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['additem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['subscriptions-group']>['additem']['post']>[0]
      options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['additem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsGroupGroupIdAdditemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscriptions-group'](params).additem.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsGroupGroupIdAdditem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['additem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']>['additem']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['subscriptions-group']>['additem']['post']>[0]
          options: Parameters<
            ReturnType<(typeof client)['subscriptions-group']>['additem']['post']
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
  const mutationDefaults = getPostSubscriptionsGroupGroupIdAdditemMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdAddressesQueryKey(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
) {
  return ['subscriptions-group', '/subscriptions-group/{groupId}/addresses', params] as const
}

export function getSubscriptionsGroupGroupIdAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupGroupIdAddressesQueryKey>
  >({
    queryKey: getSubscriptionsGroupGroupIdAddressesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group'](params).addresses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroupGroupIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsGroupGroupIdAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroupGroupIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsGroupGroupIdAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSubscriptionsGroupGroupIdAddressesMutationKey() {
  return ['subscriptions-group', '/subscriptions-group/{groupId}/addresses', 'POST'] as const
}

export function getPostSubscriptionsGroupGroupIdAddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['subscriptions-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['subscriptions-group']>['addresses']['post']>[0]
      options: Parameters<
        ReturnType<(typeof client)['subscriptions-group']>['addresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsGroupGroupIdAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscriptions-group'](params).addresses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsGroupGroupIdAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['subscriptions-group']>['addresses']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['subscriptions-group']>['addresses']['post']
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
  const mutationDefaults = getPostSubscriptionsGroupGroupIdAddressesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSubscriptionsGroupGroupIdCancelMutationKey() {
  return ['subscriptions-group', '/subscriptions-group/{groupId}/cancel', 'PATCH'] as const
}

export function getPatchSubscriptionsGroupGroupIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['cancel']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['subscriptions-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['cancel']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['subscriptions-group']>['cancel']['patch']>[0]
      options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['cancel']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSubscriptionsGroupGroupIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscriptions-group'](params).cancel.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchSubscriptionsGroupGroupIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['cancel']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']>['cancel']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['subscriptions-group']>['cancel']['patch']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['subscriptions-group']>['cancel']['patch']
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
  const mutationDefaults = getPatchSubscriptionsGroupGroupIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdConfigQueryKey(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
) {
  return ['subscriptions-group', '/subscriptions-group/{groupId}/config', params] as const
}

export function getSubscriptionsGroupGroupIdConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupGroupIdConfigQueryKey>
  >({
    queryKey: getSubscriptionsGroupGroupIdConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group'](params).config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroupGroupIdConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsGroupGroupIdConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroupGroupIdConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsGroupGroupIdConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdConversationMessageQueryKey(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
) {
  return [
    'subscriptions-group',
    '/subscriptions-group/{groupId}/conversation-message',
    params,
  ] as const
}

export function getSubscriptionsGroupGroupIdConversationMessageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: Parameters<
    ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupGroupIdConversationMessageQueryKey>
  >({
    queryKey: getSubscriptionsGroupGroupIdConversationMessageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group'](params)[
        'conversation-message'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroupGroupIdConversationMessage<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdConversationMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsGroupGroupIdConversationMessageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroupGroupIdConversationMessage<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdConversationMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsGroupGroupIdConversationMessageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdFrequencyOptionsQueryKey(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
) {
  return [
    'subscriptions-group',
    '/subscriptions-group/{groupId}/frequency-options',
    params,
  ] as const
}

export function getSubscriptionsGroupGroupIdFrequencyOptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: Parameters<
    ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupGroupIdFrequencyOptionsQueryKey>
  >({
    queryKey: getSubscriptionsGroupGroupIdFrequencyOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group'](params)['frequency-options'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroupGroupIdFrequencyOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdFrequencyOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsGroupGroupIdFrequencyOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroupGroupIdFrequencyOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdFrequencyOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsGroupGroupIdFrequencyOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdPaymentSystemsQueryKey(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
) {
  return ['subscriptions-group', '/subscriptions-group/{groupId}/payment-systems', params] as const
}

export function getSubscriptionsGroupGroupIdPaymentSystemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: Parameters<
    ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupGroupIdPaymentSystemsQueryKey>
  >({
    queryKey: getSubscriptionsGroupGroupIdPaymentSystemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group'](params)['payment-systems'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroupGroupIdPaymentSystems<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdPaymentSystemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsGroupGroupIdPaymentSystemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroupGroupIdPaymentSystems<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdPaymentSystemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsGroupGroupIdPaymentSystemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdWillCreateQueryKey(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
) {
  return ['subscriptions-group', '/subscriptions-group/{groupId}/will-create', params] as const
}

export function getSubscriptionsGroupGroupIdWillCreateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsGroupGroupIdWillCreateQueryKey>
  >({
    queryKey: getSubscriptionsGroupGroupIdWillCreateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriptions-group'](params)['will-create'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsGroupGroupIdWillCreate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdWillCreateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsGroupGroupIdWillCreateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsGroupGroupIdWillCreate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsGroupGroupIdWillCreateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsGroupGroupIdWillCreateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSubscriptionsGroupGroupidInstancesInstanceIdRetryMutationKey() {
  return [
    'subscriptions-group',
    '/subscriptions-group/{groupid}/instances/{instanceId}/retry',
    'POST',
  ] as const
}

export function getPostSubscriptionsGroupGroupidInstancesInstanceIdRetryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['subscriptions-group']>['instances']>['retry']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  params2: Parameters<ReturnType<(typeof client)['subscriptions-group']>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['subscriptions-group']>['instances']
          >['retry']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['subscriptions-group']>['instances']>['retry']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client)['subscriptions-group']>['instances']>['retry']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsGroupGroupidInstancesInstanceIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscriptions-group'](params)
        .instances(params2)
        .retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsGroupGroupidInstancesInstanceIdRetry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['subscriptions-group']>['instances']>['retry']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['subscriptions-group']>[0],
  params2: Parameters<ReturnType<(typeof client)['subscriptions-group']>['instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['subscriptions-group']>['instances']
              >['retry']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['subscriptions-group']>['instances']
            >['retry']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<(typeof client)['subscriptions-group']>['instances']
            >['retry']['post']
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
  const mutationDefaults = getPostSubscriptionsGroupGroupidInstancesInstanceIdRetryMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsListQueryKey() {
  return ['subscriptions', '/subscriptions/list'] as const
}

export function getSubscriptionsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscriptions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.list.get>>['error'], null>,
>(options: Parameters<typeof client.subscriptions.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsListQueryKey>
  >({
    queryKey: getSubscriptionsListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscriptions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSubscriptionsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscriptions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSubscriptionsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubscriptionsSubscriptionIdQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}', params] as const
}

export function getSubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchSubscriptionsSubscriptionIdMutationKey() {
  return ['subscriptions', '/subscriptions/{subscriptionId}', 'PATCH'] as const
}

export function getPatchSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['patch']>[0]
      options: Parameters<ReturnType<typeof client.subscriptions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['patch']>[0]
          options: Parameters<ReturnType<typeof client.subscriptions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSubscriptionsSubscriptionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSubscriptionsSubscriptionIdAddressesMutationKey() {
  return ['subscriptions', '/subscriptions/{subscriptionId}/addresses', 'POST'] as const
}

export function getPostSubscriptionsSubscriptionIdAddressesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['addresses']['post']>[0]
      options: Parameters<ReturnType<typeof client.subscriptions>['addresses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsSubscriptionIdAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsSubscriptionIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['addresses']['post']>[0]
          options: Parameters<ReturnType<typeof client.subscriptions>['addresses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSubscriptionsSubscriptionIdAddressesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSubscriptionsSubscriptionIdCancelMutationKey() {
  return ['subscriptions', '/subscriptions/{subscriptionId}/cancel', 'PATCH'] as const
}

export function getPatchSubscriptionsSubscriptionIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['cancel']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['cancel']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscriptions>['cancel']['patch']>[0]
      options: Parameters<ReturnType<typeof client.subscriptions>['cancel']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSubscriptionsSubscriptionIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).cancel.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSubscriptionsSubscriptionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['cancel']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['cancel']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.subscriptions>['cancel']['patch']>[0]
          options: Parameters<ReturnType<typeof client.subscriptions>['cancel']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSubscriptionsSubscriptionIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsSubscriptionIdFrequencyOptionsQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}/frequency-options', params] as const
}

export function getSubscriptionsSubscriptionIdFrequencyOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: Parameters<ReturnType<typeof client.subscriptions>['frequency-options']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdFrequencyOptionsQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdFrequencyOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        ['frequency-options'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSubscriptionIdFrequencyOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdFrequencyOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subscriptions>['frequency-options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsSubscriptionIdFrequencyOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSubscriptionIdFrequencyOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdFrequencyOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subscriptions>['frequency-options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdFrequencyOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
