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

export function getAdminKey() {
  return ['admin'] as const
}

export function getBouncesKey() {
  return ['bounces'] as const
}

export function getCampaignsKey() {
  return ['campaigns'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getDashboardKey() {
  return ['dashboard'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getImportKey() {
  return ['import'] as const
}

export function getLangKey() {
  return ['lang'] as const
}

export function getListsKey() {
  return ['lists'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getMaintenanceKey() {
  return ['maintenance'] as const
}

export function getMediaKey() {
  return ['media'] as const
}

export function getPublicKey() {
  return ['public'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSubscribersKey() {
  return ['subscribers'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getTxKey() {
  return ['tx'] as const
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions(options?: Parameters<typeof client.config.get>[0]) {
  return {
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLangLangQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.lang>[0]>) {
  return ['lang', '/lang/{lang}', toValue(params)] as const
}

export function getLangLangQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lang>[0]>,
  options?: Parameters<ReturnType<typeof client.lang>['get']>[0],
) {
  return {
    queryKey: computed(() => getLangLangQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lang(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLangLang<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lang>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lang>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lang>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lang>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lang>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLangLangQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lang>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLangLangQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lang(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDashboardChartsQueryKey() {
  return ['dashboard', '/dashboard/charts'] as const
}

export function getDashboardChartsQueryOptions(
  options?: Parameters<typeof client.dashboard.charts.get>[0],
) {
  return {
    queryKey: getDashboardChartsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dashboard.charts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardCharts<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard.charts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.charts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dashboard.charts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dashboard.charts.get>>, { error: null }>['data'],
          ReturnType<typeof getDashboardChartsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.charts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDashboardChartsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dashboard.charts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDashboardCountsQueryKey() {
  return ['dashboard', '/dashboard/counts'] as const
}

export function getDashboardCountsQueryOptions(
  options?: Parameters<typeof client.dashboard.counts.get>[0],
) {
  return {
    queryKey: getDashboardCountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dashboard.counts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardCounts<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard.counts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.counts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dashboard.counts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dashboard.counts.get>>, { error: null }>['data'],
          ReturnType<typeof getDashboardCountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.counts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDashboardCountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dashboard.counts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSettingsQueryKey() {
  return ['settings', '/settings'] as const
}

export function getSettingsQueryOptions(options?: Parameters<typeof client.settings.get>[0]) {
  return {
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSettingsMutationKey() {
  return ['settings', '/settings', 'PUT'] as const
}

export function getPutSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.put>[0]
      options?: Parameters<typeof client.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.put>[0]
            options?: Parameters<typeof client.settings.put>[1]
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
  const mutationDefaults = getPutSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSettingsSmtpTestMutationKey() {
  return ['settings', '/settings/smtp/test', 'POST'] as const
}

export function getPostSettingsSmtpTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.smtp.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.smtp.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.smtp.test.post>[0]
      options?: Parameters<typeof client.settings.smtp.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsSmtpTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.smtp.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsSmtpTest<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.smtp.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.smtp.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.settings.smtp.test.post>[0]
            options?: Parameters<typeof client.settings.smtp.test.post>[1]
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
  const mutationDefaults = getPostSettingsSmtpTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminReloadMutationKey() {
  return ['admin', '/admin/reload', 'POST'] as const
}

export function getPostAdminReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.reload.post>[0]
      options?: Parameters<typeof client.admin.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminReload<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.reload.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.reload.post>[0]
            options?: Parameters<typeof client.admin.reload.post>[1]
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
  const mutationDefaults = getPostAdminReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLogsQueryKey() {
  return ['logs', '/logs'] as const
}

export function getLogsQueryOptions(options?: Parameters<typeof client.logs.get>[0]) {
  return {
    queryKey: getLogsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscribersQueryKey(options?: Parameters<typeof client.subscribers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscribers', '/subscribers', keyArgs] as const
}

export function getSubscribersQueryOptions(options?: Parameters<typeof client.subscribers.get>[0]) {
  return {
    queryKey: getSubscribersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscribers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscribers<
  TData = Extract<Awaited<ReturnType<typeof client.subscribers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subscribers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subscribers.get>>, { error: null }>['data'],
          ReturnType<typeof getSubscribersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscribers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscribersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscribers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSubscribersMutationKey() {
  return ['subscribers', '/subscribers', 'POST'] as const
}

export function getPostSubscribersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscribers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscribers.post>[0]
      options?: Parameters<typeof client.subscribers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscribersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscribers<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subscribers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subscribers.post>[0]
            options?: Parameters<typeof client.subscribers.post>[1]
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
  const mutationDefaults = getPostSubscribersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSubscribersMutationKey() {
  return ['subscribers', '/subscribers', 'DELETE'] as const
}

export function getDeleteSubscribersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscribers.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.subscribers.delete>[0]
      options: Parameters<typeof client.subscribers.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscribersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscribers<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subscribers.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.subscribers.delete>[0]
            options: Parameters<typeof client.subscribers.delete>[1]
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
  const mutationDefaults = getDeleteSubscribersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscribersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
) {
  return ['subscribers', '/subscribers/{id}', toValue(params)] as const
}

export function getSubscribersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: Parameters<ReturnType<typeof client.subscribers>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscribersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscribers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubscribersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscribersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscribers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscribersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscribers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSubscribersIdMutationKey() {
  return ['subscribers', '/subscribers/{id}', 'PUT'] as const
}

export function getPutSubscribersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscribers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscribers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.subscribers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscribersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscribersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscribers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.subscribers>['put']>[1]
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
  const mutationDefaults = getPutSubscribersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSubscribersIdMutationKey() {
  return ['subscribers', '/subscribers/{id}', 'DELETE'] as const
}

export function getDeleteSubscribersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscribers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscribers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subscribers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscribersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscribersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.subscribers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.subscribers>['delete']>[1]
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
  const mutationDefaults = getDeleteSubscribersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSubscribersListsMutationKey() {
  return ['subscribers', '/subscribers/lists', 'PUT'] as const
}

export function getPutSubscribersListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.lists.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscribers.lists.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscribers.lists.put>[0]
      options?: Parameters<typeof client.subscribers.lists.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscribersListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers.lists.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscribersLists<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.lists.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscribers.lists.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subscribers.lists.put>[0]
            options?: Parameters<typeof client.subscribers.lists.put>[1]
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
  const mutationDefaults = getPutSubscribersListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSubscribersListsIdMutationKey() {
  return ['subscribers', '/subscribers/lists/{id}', 'PUT'] as const
}

export function getPutSubscribersListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers.lists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscribers.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscribers.lists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscribers.lists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.subscribers.lists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscribersListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers.lists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscribersListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers.lists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers.lists>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscribers.lists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.subscribers.lists>['put']>[1]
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
  const mutationDefaults = getPutSubscribersListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSubscribersBlocklistMutationKey() {
  return ['subscribers', '/subscribers/blocklist', 'PUT'] as const
}

export function getPutSubscribersBlocklistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.blocklist.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscribers.blocklist.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscribers.blocklist.put>[0]
      options?: Parameters<typeof client.subscribers.blocklist.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscribersBlocklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers.blocklist.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscribersBlocklist<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.blocklist.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscribers.blocklist.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subscribers.blocklist.put>[0]
            options?: Parameters<typeof client.subscribers.blocklist.put>[1]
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
  const mutationDefaults = getPutSubscribersBlocklistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSubscribersIdBlocklistMutationKey() {
  return ['subscribers', '/subscribers/{id}/blocklist', 'PUT'] as const
}

export function getPutSubscribersIdBlocklistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['blocklist']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscribers>['blocklist']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscribers>['blocklist']['put']>[0]
      options?: Parameters<ReturnType<typeof client.subscribers>['blocklist']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscribersIdBlocklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers(toValue(params)).blocklist.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscribersIdBlocklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['blocklist']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['blocklist']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscribers>['blocklist']['put']>[0]
            options?: Parameters<ReturnType<typeof client.subscribers>['blocklist']['put']>[1]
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
  const mutationDefaults = getPutSubscribersIdBlocklistMutationOptions<TError, TOnMutateResult>(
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

export function getSubscribersIdExportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
) {
  return ['subscribers', '/subscribers/{id}/export', toValue(params)] as const
}

export function getSubscribersIdExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: Parameters<ReturnType<typeof client.subscribers>['export']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscribersIdExportQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscribers(toValue(params))
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubscribersIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['export']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['export']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscribersIdExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscribers>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscribersIdExportQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscribers(toValue(params))
          .export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscribersIdBouncesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
) {
  return ['subscribers', '/subscribers/{id}/bounces', toValue(params)] as const
}

export function getSubscribersIdBouncesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: Parameters<ReturnType<typeof client.subscribers>['bounces']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscribersIdBouncesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscribers(toValue(params))
        .bounces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubscribersIdBounces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['bounces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['bounces']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['bounces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['bounces']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscribersIdBouncesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscribers>['bounces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscribersIdBouncesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscribers(toValue(params))
          .bounces.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSubscribersIdBouncesMutationKey() {
  return ['subscribers', '/subscribers/{id}/bounces', 'DELETE'] as const
}

export function getDeleteSubscribersIdBouncesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['bounces']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscribers>['bounces']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscribers>['bounces']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subscribers>['bounces']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscribersIdBouncesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscribers(toValue(params))
        .bounces.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscribersIdBounces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['bounces']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['bounces']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.subscribers>['bounces']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.subscribers>['bounces']['delete']>[1]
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
  const mutationDefaults = getDeleteSubscribersIdBouncesMutationOptions<TError, TOnMutateResult>(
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

export function getPostSubscribersIdOptinMutationKey() {
  return ['subscribers', '/subscribers/{id}/optin', 'POST'] as const
}

export function getPostSubscribersIdOptinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['optin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscribers>['optin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscribers>['optin']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscribers>['optin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscribersIdOptinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers(toValue(params)).optin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscribersIdOptin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscribers>['optin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscribers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscribers>['optin']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.subscribers>['optin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.subscribers>['optin']['post']>[1]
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
  const mutationDefaults = getPostSubscribersIdOptinMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSubscribersQueryDeleteMutationKey() {
  return ['subscribers', '/subscribers/query/delete', 'POST'] as const
}

export function getPostSubscribersQueryDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.query.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.subscribers.query.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.subscribers.query.delete.post>[0]
      options?: Parameters<typeof client.subscribers.query.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscribersQueryDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers.query.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscribersQueryDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.query.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscribers.query.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subscribers.query.delete.post>[0]
            options?: Parameters<typeof client.subscribers.query.delete.post>[1]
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
  const mutationDefaults = getPostSubscribersQueryDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSubscribersQueryBlocklistMutationKey() {
  return ['subscribers', '/subscribers/query/blocklist', 'PUT'] as const
}

export function getPutSubscribersQueryBlocklistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.subscribers.query.blocklist.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.subscribers.query.blocklist.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.subscribers.query.blocklist.put>[0]
      options?: Parameters<typeof client.subscribers.query.blocklist.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscribersQueryBlocklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers.query.blocklist.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscribersQueryBlocklist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.subscribers.query.blocklist.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscribers.query.blocklist.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subscribers.query.blocklist.put>[0]
            options?: Parameters<typeof client.subscribers.query.blocklist.put>[1]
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
  const mutationDefaults = getPutSubscribersQueryBlocklistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSubscribersQueryListsMutationKey() {
  return ['subscribers', '/subscribers/query/lists', 'PUT'] as const
}

export function getPutSubscribersQueryListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.query.lists.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.subscribers.query.lists.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.subscribers.query.lists.put>[0]
      options?: Parameters<typeof client.subscribers.query.lists.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscribersQueryListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribers.query.lists.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscribersQueryLists<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribers.query.lists.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscribers.query.lists.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subscribers.query.lists.put>[0]
            options?: Parameters<typeof client.subscribers.query.lists.put>[1]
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
  const mutationDefaults = getPutSubscribersQueryListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBouncesQueryKey(options?: Parameters<typeof client.bounces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bounces', '/bounces', keyArgs] as const
}

export function getBouncesQueryOptions(options?: Parameters<typeof client.bounces.get>[0]) {
  return {
    queryKey: getBouncesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bounces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBounces<
  TData = Extract<Awaited<ReturnType<typeof client.bounces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bounces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bounces.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bounces.get>>, { error: null }>['data'],
          ReturnType<typeof getBouncesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bounces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBouncesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bounces.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBouncesMutationKey() {
  return ['bounces', '/bounces', 'DELETE'] as const
}

export function getDeleteBouncesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bounces.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bounces.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.bounces.delete>[0]
      options?: Parameters<typeof client.bounces.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBouncesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bounces.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBounces<
  TError = Exclude<Awaited<ReturnType<typeof client.bounces.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bounces.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.bounces.delete>[0]
            options?: Parameters<typeof client.bounces.delete>[1]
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
  const mutationDefaults = getDeleteBouncesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBouncesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bounces>[0]>,
) {
  return ['bounces', '/bounces/{id}', toValue(params)] as const
}

export function getBouncesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bounces>[0]>,
  options?: Parameters<ReturnType<typeof client.bounces>['get']>[0],
) {
  return {
    queryKey: computed(() => getBouncesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bounces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBouncesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bounces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bounces>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bounces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bounces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bounces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBouncesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bounces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBouncesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bounces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBouncesIdMutationKey() {
  return ['bounces', '/bounces/{id}', 'DELETE'] as const
}

export function getDeleteBouncesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bounces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bounces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bounces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bounces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bounces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBouncesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bounces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBouncesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bounces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bounces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bounces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bounces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bounces>['delete']>[1]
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
  const mutationDefaults = getDeleteBouncesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListsQueryKey(options?: Parameters<typeof client.lists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists', keyArgs] as const
}

export function getListsQueryOptions(options?: Parameters<typeof client.lists.get>[0]) {
  return {
    queryKey: getListsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLists<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
          ReturnType<typeof getListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lists.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostListsMutationKey() {
  return ['lists', '/lists', 'POST'] as const
}

export function getPostListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lists.post>[0]
      options?: Parameters<typeof client.lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLists<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.lists.post>[0]
            options?: Parameters<typeof client.lists.post>[1]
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
  const mutationDefaults = getPostListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListsListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
) {
  return ['lists', '/lists/{list_id}', toValue(params)] as const
}

export function getListsListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsListIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsListIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutListsListIdMutationKey() {
  return ['lists', '/lists/{list_id}', 'PUT'] as const
}

export function getPutListsListIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.lists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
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
  const mutationDefaults = getPutListsListIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteListsListIdMutationKey() {
  return ['lists', '/lists/{list_id}', 'DELETE'] as const
}

export function getDeleteListsListIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.lists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.lists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['delete']>[1]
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
  const mutationDefaults = getDeleteListsListIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImportSubscribersQueryKey() {
  return ['import', '/import/subscribers'] as const
}

export function getImportSubscribersQueryOptions(
  options?: Parameters<typeof client.import.subscribers.get>[0],
) {
  return {
    queryKey: getImportSubscribersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.import.subscribers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImportSubscribers<
  TData = Extract<
    Awaited<ReturnType<typeof client.import.subscribers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.import.subscribers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.import.subscribers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.import.subscribers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportSubscribersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.import.subscribers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImportSubscribersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.import.subscribers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostImportSubscribersMutationKey() {
  return ['import', '/import/subscribers', 'POST'] as const
}

export function getPostImportSubscribersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.import.subscribers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.import.subscribers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.import.subscribers.post>[0]
      options?: Parameters<typeof client.import.subscribers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportSubscribersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.import.subscribers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportSubscribers<
  TError = Exclude<Awaited<ReturnType<typeof client.import.subscribers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.import.subscribers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.import.subscribers.post>[0]
            options?: Parameters<typeof client.import.subscribers.post>[1]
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
  const mutationDefaults = getPostImportSubscribersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteImportSubscribersMutationKey() {
  return ['import', '/import/subscribers', 'DELETE'] as const
}

export function getDeleteImportSubscribersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.import.subscribers.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.import.subscribers.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.import.subscribers.delete>[0]
      options?: Parameters<typeof client.import.subscribers.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImportSubscribersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.import.subscribers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImportSubscribers<
  TError = Exclude<Awaited<ReturnType<typeof client.import.subscribers.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.import.subscribers.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.import.subscribers.delete>[0]
            options?: Parameters<typeof client.import.subscribers.delete>[1]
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
  const mutationDefaults = getDeleteImportSubscribersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImportSubscribersLogsQueryKey() {
  return ['import', '/import/subscribers/logs'] as const
}

export function getImportSubscribersLogsQueryOptions(
  options?: Parameters<typeof client.import.subscribers.logs.get>[0],
) {
  return {
    queryKey: getImportSubscribersLogsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.import.subscribers.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImportSubscribersLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.import.subscribers.logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.import.subscribers.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.import.subscribers.logs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.import.subscribers.logs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportSubscribersLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.import.subscribers.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImportSubscribersLogsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.import.subscribers.logs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCampaignsQueryKey(options?: Parameters<typeof client.campaigns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns', keyArgs] as const
}

export function getCampaignsQueryOptions(options?: Parameters<typeof client.campaigns.get>[0]) {
  return {
    queryKey: getCampaignsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.campaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
          ReturnType<typeof getCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCampaignsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.campaigns.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCampaignsMutationKey() {
  return ['campaigns', '/campaigns', 'POST'] as const
}

export function getPostCampaignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.campaigns.post>[0]
      options?: Parameters<typeof client.campaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.campaigns.post>[0]
            options?: Parameters<typeof client.campaigns.post>[1]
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
  const mutationDefaults = getPostCampaignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCampaignsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns/{id}', toValue(params), keyArgs] as const
}

export function getCampaignsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0],
) {
  return {
    queryKey: computed(() => getCampaignsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .campaigns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCampaignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCampaignsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCampaignsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .campaigns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCampaignsIdMutationKey() {
  return ['campaigns', '/campaigns/{id}', 'PUT'] as const
}

export function getPutCampaignsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['put']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCampaignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCampaignsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['put']>[1]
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
  const mutationDefaults = getPutCampaignsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCampaignsIdMutationKey() {
  return ['campaigns', '/campaigns/{id}', 'DELETE'] as const
}

export function getDeleteCampaignsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCampaignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCampaignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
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
  const mutationDefaults = getDeleteCampaignsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCampaignsRunningStatsQueryKey(
  options: Parameters<typeof client.campaigns.running.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns/running/stats', keyArgs] as const
}

export function getCampaignsRunningStatsQueryOptions(
  options: Parameters<typeof client.campaigns.running.stats.get>[0],
) {
  return {
    queryKey: getCampaignsRunningStatsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.campaigns.running.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCampaignsRunningStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.campaigns.running.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.running.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.campaigns.running.stats.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.campaigns.running.stats.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCampaignsRunningStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.campaigns.running.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCampaignsRunningStatsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.campaigns.running.stats.get({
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

export function getCampaignsAnalyticsTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns.analytics>[0]>,
  options: Parameters<ReturnType<typeof client.campaigns.analytics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns/analytics/{type}', toValue(params), keyArgs] as const
}

export function getCampaignsAnalyticsTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns.analytics>[0]>,
  options: Parameters<ReturnType<typeof client.campaigns.analytics>['get']>[0],
) {
  return {
    queryKey: computed(() => getCampaignsAnalyticsTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.campaigns
        .analytics(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCampaignsAnalyticsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns.analytics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns.analytics>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns.analytics>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns.analytics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns.analytics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCampaignsAnalyticsTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.campaigns.analytics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCampaignsAnalyticsTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.campaigns
          .analytics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCampaignsIdPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
) {
  return ['campaigns', '/campaigns/{id}/preview', toValue(params)] as const
}

export function getCampaignsIdPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.campaigns>['preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getCampaignsIdPreviewQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .campaigns(toValue(params))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCampaignsIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['preview']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCampaignsIdPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.campaigns>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCampaignsIdPreviewQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .campaigns(toValue(params))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCampaignsIdPreviewMutationKey() {
  return ['campaigns', '/campaigns/{id}/preview', 'POST'] as const
}

export function getPostCampaignsIdPreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['preview']['post']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsIdPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaignsIdPreview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['preview']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['preview']['post']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['preview']['post']>[1]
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
  const mutationDefaults = getPostCampaignsIdPreviewMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCampaignsIdTextMutationKey() {
  return ['campaigns', '/campaigns/{id}/text', 'POST'] as const
}

export function getPostCampaignsIdTextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['text']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['text']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['text']['post']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['text']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsIdTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).text.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaignsIdText<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['text']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['text']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['text']['post']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['text']['post']>[1]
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
  const mutationDefaults = getPostCampaignsIdTextMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCampaignsIdStatusMutationKey() {
  return ['campaigns', '/campaigns/{id}/status', 'PUT'] as const
}

export function getPutCampaignsIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCampaignsIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCampaignsIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['status']['put']>[1]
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
  const mutationDefaults = getPutCampaignsIdStatusMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCampaignsIdArchiveMutationKey() {
  return ['campaigns', '/campaigns/{id}/archive', 'PUT'] as const
}

export function getPutCampaignsIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['archive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['archive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['archive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCampaignsIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCampaignsIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['archive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['archive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['archive']['put']>[1]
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
  const mutationDefaults = getPutCampaignsIdArchiveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCampaignsIdContentMutationKey() {
  return ['campaigns', '/campaigns/{id}/content', 'POST'] as const
}

export function getPostCampaignsIdContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['content']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['content']['post']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['content']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).content.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaignsIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['content']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['content']['post']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['content']['post']>[1]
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
  const mutationDefaults = getPostCampaignsIdContentMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCampaignsIdTestMutationKey() {
  return ['campaigns', '/campaigns/{id}/test', 'POST'] as const
}

export function getPostCampaignsIdTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['test']['post']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(toValue(params)).test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaignsIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.campaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.campaigns>['test']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.campaigns>['test']['post']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['test']['post']>[1]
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
  const mutationDefaults = getPostCampaignsIdTestMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMediaQueryKey() {
  return ['media', '/media'] as const
}

export function getMediaQueryOptions(options?: Parameters<typeof client.media.get>[0]) {
  return {
    queryKey: getMediaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.media.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMedia<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
          ReturnType<typeof getMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMediaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.media.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMediaMutationKey() {
  return ['media', '/media', 'POST'] as const
}

export function getPostMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.media.post>[0]
      options?: Parameters<typeof client.media.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.media.post>[0]
            options?: Parameters<typeof client.media.post>[1]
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
  const mutationDefaults = getPostMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMediaIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>) {
  return ['media', '/media/{id}', toValue(params)] as const
}

export function getMediaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: Parameters<ReturnType<typeof client.media>['get']>[0],
) {
  return {
    queryKey: computed(() => getMediaIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .media(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMediaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMediaIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .media(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteMediaIdMutationKey() {
  return ['media', '/media/{id}', 'DELETE'] as const
}

export function getDeleteMediaIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMediaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMediaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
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
  const mutationDefaults = getDeleteMediaIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesQueryKey(options: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function getTemplatesQueryOptions(options: Parameters<typeof client.templates.get>[0]) {
  return {
    queryKey: getTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates.get({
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

export function getPostTemplatesMutationKey() {
  return ['templates', '/templates', 'POST'] as const
}

export function getPostTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.post>[0]
      options?: Parameters<typeof client.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.post>[0]
            options?: Parameters<typeof client.templates.post>[1]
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
  const mutationDefaults = getPostTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{id}', toValue(params), keyArgs] as const
}

export function getTemplatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTemplatesIdMutationKey() {
  return ['templates', '/templates/{id}', 'PUT'] as const
}

export function getPutTemplatesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTemplatesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['put']>[1]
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
  const mutationDefaults = getPutTemplatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTemplatesIdMutationKey() {
  return ['templates', '/templates/{id}', 'DELETE'] as const
}

export function getDeleteTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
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
  const mutationDefaults = getDeleteTemplatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTemplatesPreviewMutationKey() {
  return ['templates', '/templates/preview', 'POST'] as const
}

export function getPostTemplatesPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.preview.post>[0]
      options?: Parameters<typeof client.templates.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.preview.post>[0]
            options?: Parameters<typeof client.templates.preview.post>[1]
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
  const mutationDefaults = getPostTemplatesPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesIdPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
) {
  return ['templates', '/templates/{id}/preview', toValue(params)] as const
}

export function getTemplatesIdPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesIdPreviewQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['preview']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesIdPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesIdPreviewQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTemplatesIdDefaultMutationKey() {
  return ['templates', '/templates/{id}/default', 'PUT'] as const
}

export function getPutTemplatesIdDefaultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['default']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['default']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.templates>['default']['put']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['default']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTemplatesIdDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(toValue(params)).default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTemplatesIdDefault<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['default']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['default']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.templates>['default']['put']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['default']['put']>[1]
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
  const mutationDefaults = getPutTemplatesIdDefaultMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTxMutationKey() {
  return ['tx', '/tx', 'POST'] as const
}

export function getPostTxMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tx.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tx.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.tx.post>[0]; options?: Parameters<typeof client.tx.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostTxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tx.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTx<
  TError = Exclude<Awaited<ReturnType<typeof client.tx.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tx.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tx.post>[0]
            options?: Parameters<typeof client.tx.post>[1]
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
  const mutationDefaults = getPostTxMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMaintenanceSubscribersTypeMutationKey() {
  return ['maintenance', '/maintenance/subscribers/{type}', 'DELETE'] as const
}

export function getDeleteMaintenanceSubscribersTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance.subscribers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.maintenance.subscribers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maintenance.subscribers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.maintenance.subscribers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.maintenance.subscribers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMaintenanceSubscribersTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maintenance
        .subscribers(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMaintenanceSubscribersType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance.subscribers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.maintenance.subscribers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maintenance.subscribers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.maintenance.subscribers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.maintenance.subscribers>['delete']>[1]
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
  const mutationDefaults = getDeleteMaintenanceSubscribersTypeMutationOptions<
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

export function getDeleteMaintenanceAnalyticsTypeMutationKey() {
  return ['maintenance', '/maintenance/analytics/{type}', 'DELETE'] as const
}

export function getDeleteMaintenanceAnalyticsTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance.analytics>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.maintenance.analytics>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maintenance.analytics>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.maintenance.analytics>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.maintenance.analytics>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMaintenanceAnalyticsTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maintenance
        .analytics(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMaintenanceAnalyticsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance.analytics>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.maintenance.analytics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maintenance.analytics>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.maintenance.analytics>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.maintenance.analytics>['delete']>[1]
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
  const mutationDefaults = getDeleteMaintenanceAnalyticsTypeMutationOptions<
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

export function getDeleteMaintenanceSubscriptionsUnconfirmedMutationKey() {
  return ['maintenance', '/maintenance/subscriptions/unconfirmed', 'DELETE'] as const
}

export function getDeleteMaintenanceSubscriptionsUnconfirmedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.maintenance.subscriptions.unconfirmed.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.maintenance.subscriptions.unconfirmed.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.maintenance.subscriptions.unconfirmed.delete>[0]
      options?: Parameters<typeof client.maintenance.subscriptions.unconfirmed.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMaintenanceSubscriptionsUnconfirmedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maintenance.subscriptions.unconfirmed.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMaintenanceSubscriptionsUnconfirmed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.maintenance.subscriptions.unconfirmed.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.maintenance.subscriptions.unconfirmed.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.maintenance.subscriptions.unconfirmed.delete>[0]
            options?: Parameters<typeof client.maintenance.subscriptions.unconfirmed.delete>[1]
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
  const mutationDefaults = getDeleteMaintenanceSubscriptionsUnconfirmedMutationOptions<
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

export function getPublicListsQueryKey() {
  return ['public', '/public/lists'] as const
}

export function getPublicListsQueryOptions(
  options?: Parameters<typeof client.public.lists.get>[0],
) {
  return {
    queryKey: getPublicListsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.public.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePublicLists<
  TData = Extract<Awaited<ReturnType<typeof client.public.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.public.lists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.public.lists.get>>, { error: null }>['data'],
          ReturnType<typeof getPublicListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.public.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPublicListsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.public.lists.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPublicSubscriptionMutationKey() {
  return ['public', '/public/subscription', 'POST'] as const
}

export function getPostPublicSubscriptionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.public.subscription.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.public.subscription.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.public.subscription.post>[0]
      options?: Parameters<typeof client.public.subscription.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublicSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.subscription.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublicSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.public.subscription.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.public.subscription.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.public.subscription.post>[0]
            options?: Parameters<typeof client.public.subscription.post>[1]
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
  const mutationDefaults = getPostPublicSubscriptionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
