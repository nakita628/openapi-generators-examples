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

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1AlertsQueryKey(
  options?: Parameters<typeof client.v1beta1.alerts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts', keyArgs] as const
}

export function getV1beta1AlertsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>['error'], null>,
>(options?: Parameters<typeof client.v1beta1.alerts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1AlertsQueryKey>
  >({
    queryKey: getV1beta1AlertsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Alerts<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1AlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1AlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Alerts<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1AlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1AlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1beta1AlertsAlertIdQueryKey(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts/{alertId}', params, keyArgs] as const
}

export function getV1beta1AlertsAlertIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1AlertsAlertIdQueryKey>
  >({
    queryKey: getV1beta1AlertsAlertIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .alerts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1AlertsAlertId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1AlertsAlertIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1AlertsAlertIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1AlertsAlertId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1AlertsAlertIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1AlertsAlertIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1beta1AlertsAlertIdMutationKey() {
  return ['v1beta1', '/v1beta1/alerts/{alertId}', 'DELETE'] as const
}

export function getDeleteV1beta1AlertsAlertIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta1AlertsAlertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1.alerts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta1AlertsAlertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1beta1AlertsAlertIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1beta1AlertsAlertIdFeedbackQueryKey(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts/{alertId}/feedback', params, keyArgs] as const
}

export function getV1beta1AlertsAlertIdFeedbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1AlertsAlertIdFeedbackQueryKey>
  >({
    queryKey: getV1beta1AlertsAlertIdFeedbackQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .alerts(params)
        .feedback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1AlertsAlertIdFeedback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1AlertsAlertIdFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1AlertsAlertIdFeedbackQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1AlertsAlertIdFeedback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1AlertsAlertIdFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1AlertsAlertIdFeedbackQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1AlertsAlertIdFeedbackMutationKey() {
  return ['v1beta1', '/v1beta1/alerts/{alertId}/feedback', 'POST'] as const
}

export function getPostV1beta1AlertsAlertIdFeedbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1AlertsAlertIdFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1.alerts(params).feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1AlertsAlertIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1AlertsAlertIdFeedbackMutationOptions<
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

export function getV1beta1AlertsAlertIdMetadataQueryKey(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts/{alertId}/metadata', params, keyArgs] as const
}

export function getV1beta1AlertsAlertIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1AlertsAlertIdMetadataQueryKey>
  >({
    queryKey: getV1beta1AlertsAlertIdMetadataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .alerts(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1AlertsAlertIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1AlertsAlertIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1AlertsAlertIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1AlertsAlertIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.alerts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1AlertsAlertIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1AlertsAlertIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1AlertsBatchDeleteMutationKey() {
  return ['v1beta1', '/v1beta1/alerts:batchDelete', 'POST'] as const
}

export function getPostV1beta1AlertsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1AlertsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1['alerts:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1AlertsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[0]
          options?: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1AlertsBatchDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1AlertsBatchUndeleteMutationKey() {
  return ['v1beta1', '/v1beta1/alerts:batchUndelete', 'POST'] as const
}

export function getPostV1beta1AlertsBatchUndeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1AlertsBatchUndeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1['alerts:batchUndelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1AlertsBatchUndelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[0]
          options?: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1AlertsBatchUndeleteMutationOptions<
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

export function getV1beta1SettingsQueryKey(
  options?: Parameters<typeof client.v1beta1.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/settings', keyArgs] as const
}

export function getV1beta1SettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.v1beta1.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1SettingsQueryKey>
  >({
    queryKey: getV1beta1SettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Settings<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1SettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Settings<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1SettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1beta1SettingsMutationKey() {
  return ['v1beta1', '/v1beta1/settings', 'PATCH'] as const
}

export function getPatchV1beta1SettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.settings.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta1.settings.patch>[0]
      options?: Parameters<typeof client.v1beta1.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1beta1SettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1beta1Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.settings.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1beta1.settings.patch>[0]
          options?: Parameters<typeof client.v1beta1.settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1beta1SettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
