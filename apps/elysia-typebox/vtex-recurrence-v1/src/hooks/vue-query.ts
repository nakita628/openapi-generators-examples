import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getSubscriptionsQueryKey(options: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
}

export function getSubscriptionsQueryOptions(
  options: Parameters<typeof client.subscriptions.get>[0],
) {
  return {
    queryKey: getSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          ReturnType<typeof getSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscriptions.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subscriptions.put>[0]
            options: Parameters<typeof client.subscriptions.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getSubscriptionsMeQueryOptions(
  options: Parameters<typeof client.subscriptions.me.get>[0],
) {
  return {
    queryKey: getSubscriptionsMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscriptions.me.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionsMe<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subscriptions.me.get>>, { error: null }>['data'],
          ReturnType<typeof getSubscriptionsMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscriptions.me.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionsSettingsQueryKey() {
  return ['subscriptions', '/subscriptions/settings'] as const
}

export function getSubscriptionsSettingsQueryOptions(
  options: Parameters<typeof client.subscriptions.settings.get>[0],
) {
  return {
    queryKey: getSubscriptionsSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscriptions.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscriptions.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.subscriptions.settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscriptions.settings.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
) {
  return ['subscriptions', '/subscriptions/{recurrenceId}', toValue(params)] as const
}

export function getSubscriptionsRecurrenceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsRecurrenceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsRecurrenceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsRecurrenceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client.subscriptions(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
) {
  return ['subscriptions', '/subscriptions/{recurrenceId}/addresses', toValue(params)] as const
}

export function getSubscriptionsRecurrenceIdAddressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options: Parameters<ReturnType<typeof client.subscriptions>['addresses']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsRecurrenceIdAddressesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .addresses.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsRecurrenceIdAddressesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsRecurrenceIdAddressesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .addresses.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client.subscriptions(toValue(params)).items.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client
        .subscriptions(toValue(params))
        .reindex.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
) {
  return ['subscriptions', '/subscriptions/{recurrenceid}/accounts', toValue(params)] as const
}

export function getSubscriptionsRecurrenceidAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options: Parameters<ReturnType<typeof client.subscriptions>['accounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsRecurrenceidAccountsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsRecurrenceidAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsRecurrenceidAccountsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .accounts.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
