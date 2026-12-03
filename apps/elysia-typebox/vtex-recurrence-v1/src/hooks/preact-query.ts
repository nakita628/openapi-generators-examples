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

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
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

export function getPutSubscriptionsMutationKey() {
  return ['subscriptions', '/subscriptions', 'PUT'] as const
}

export function getPutSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscriptions.put>[0]
      options: Parameters<typeof client.subscriptions.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.subscriptions.put>[0]
          options: Parameters<typeof client.subscriptions.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsMeQueryKey() {
  return ['subscriptions', '/subscriptions/me'] as const
}

export function getSubscriptionsMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.me.get>>['error'], null>,
>(options: Parameters<typeof client.subscriptions.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsMeQueryKey>
  >({
    queryKey: getSubscriptionsMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.me.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsMe<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSubscriptionsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptionsMe<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSubscriptionsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubscriptionsSettingsQueryKey() {
  return ['subscriptions', '/subscriptions/settings'] as const
}

export function getSubscriptionsSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscriptions.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.settings.get>>['error'], null>,
>(options: Parameters<typeof client.subscriptions.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSettingsQueryKey>
  >({
    queryKey: getSubscriptionsSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscriptions.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subscriptions.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSubscriptionsSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscriptions.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subscriptions.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSubscriptionsSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSubscriptionsSettingsMutationKey() {
  return ['subscriptions', '/subscriptions/settings', 'PUT'] as const
}

export function getPutSubscriptionsSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.settings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscriptions.settings.put>[0]
      options: Parameters<typeof client.subscriptions.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.subscriptions.settings.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.subscriptions.settings.put>[0]
          options: Parameters<typeof client.subscriptions.settings.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSubscriptionsSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsRecurrenceIdQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{recurrenceId}', params] as const
}

export function getSubscriptionsRecurrenceIdQueryOptions<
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
    ReturnType<typeof getSubscriptionsRecurrenceIdQueryKey>
  >({
    queryKey: getSubscriptionsRecurrenceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsRecurrenceId<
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
        ReturnType<typeof getSubscriptionsRecurrenceIdQueryKey>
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
      ...getSubscriptionsRecurrenceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsRecurrenceId<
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
        ReturnType<typeof getSubscriptionsRecurrenceIdQueryKey>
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
      ...getSubscriptionsRecurrenceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchSubscriptionsRecurrenceIdMutationKey() {
  return ['subscriptions', '/subscriptions/{recurrenceId}', 'PATCH'] as const
}

export function getPatchSubscriptionsRecurrenceIdMutationOptions<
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
    mutationKey: getPatchSubscriptionsRecurrenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSubscriptionsRecurrenceId<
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
  const mutationDefaults = getPatchSubscriptionsRecurrenceIdMutationOptions<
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

export function getSubscriptionsRecurrenceIdAddressesQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{recurrenceId}/addresses', params] as const
}

export function getSubscriptionsRecurrenceIdAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: Parameters<ReturnType<typeof client.subscriptions>['addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsRecurrenceIdAddressesQueryKey>
  >({
    queryKey: getSubscriptionsRecurrenceIdAddressesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .addresses.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsRecurrenceIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsRecurrenceIdAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subscriptions>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsRecurrenceIdAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsRecurrenceIdAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsRecurrenceIdAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subscriptions>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsRecurrenceIdAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSubscriptionsRecurrenceIdItemsMutationKey() {
  return ['subscriptions', '/subscriptions/{recurrenceId}/items', 'POST'] as const
}

export function getPostSubscriptionsRecurrenceIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['items']['post']>[0]
      options: Parameters<ReturnType<typeof client.subscriptions>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsRecurrenceIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsRecurrenceIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['items']['post']>[0]
          options: Parameters<ReturnType<typeof client.subscriptions>['items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSubscriptionsRecurrenceIdItemsMutationOptions<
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

export function getPatchSubscriptionsRecurrenceIdReindexMutationKey() {
  return ['subscriptions', '/subscriptions/{recurrenceId}/reindex', 'PATCH'] as const
}

export function getPatchSubscriptionsRecurrenceIdReindexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['reindex']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['reindex']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['reindex']['patch']>[0]
      options: Parameters<ReturnType<typeof client.subscriptions>['reindex']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSubscriptionsRecurrenceIdReindexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).reindex.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSubscriptionsRecurrenceIdReindex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['reindex']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['reindex']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['reindex']['patch']>[0]
          options: Parameters<ReturnType<typeof client.subscriptions>['reindex']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSubscriptionsRecurrenceIdReindexMutationOptions<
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

export function getSubscriptionsRecurrenceidAccountsQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{recurrenceid}/accounts', params] as const
}

export function getSubscriptionsRecurrenceidAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: Parameters<ReturnType<typeof client.subscriptions>['accounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsRecurrenceidAccountsQueryKey>
  >({
    queryKey: getSubscriptionsRecurrenceidAccountsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsRecurrenceidAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsRecurrenceidAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subscriptions>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubscriptionsRecurrenceidAccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsRecurrenceidAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsRecurrenceidAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subscriptions>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubscriptionsRecurrenceidAccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
