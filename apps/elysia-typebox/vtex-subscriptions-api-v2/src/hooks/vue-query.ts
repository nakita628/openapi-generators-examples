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
  params: MaybeRefOrGetter<Parameters<typeof client.report.reportStatus>[0]>,
) {
  return ['report', '/report/reportStatus/{reportId}', toValue(params)] as const
}

export function getReportReportStatusReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report.reportStatus>[0]>,
  options: Parameters<ReturnType<typeof client.report.reportStatus>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportReportStatusReportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report
        .reportStatus(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.report.reportStatus>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportReportStatusReportIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReportReportStatusReportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report
          .reportStatus(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getReportSubscriptionsByDateQueryOptions(
  options: Parameters<typeof client.report.subscriptionsByDate.get>[0],
) {
  return {
    queryKey: getReportSubscriptionsByDateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.subscriptionsByDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportSubscriptionsByDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsByDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportSubscriptionsByDateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.subscriptionsByDate.get({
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

export function getReportSubscriptionsByStatusQueryKey(
  options: Parameters<typeof client.report.subscriptionsByStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/subscriptionsByStatus', keyArgs] as const
}

export function getReportSubscriptionsByStatusQueryOptions(
  options: Parameters<typeof client.report.subscriptionsByStatus.get>[0],
) {
  return {
    queryKey: getReportSubscriptionsByStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.subscriptionsByStatus.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportSubscriptionsByStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getReportSubscriptionsByStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.subscriptionsByStatus.get({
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

export function getReportSubscriptionsOrderByDateQueryKey(
  options: Parameters<typeof client.report.subscriptionsOrderByDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/subscriptionsOrderByDate', keyArgs] as const
}

export function getReportSubscriptionsOrderByDateQueryOptions(
  options: Parameters<typeof client.report.subscriptionsOrderByDate.get>[0],
) {
  return {
    queryKey: getReportSubscriptionsOrderByDateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.subscriptionsOrderByDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportSubscriptionsOrderByDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getReportSubscriptionsOrderByDateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.subscriptionsOrderByDate.get({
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

export function getReportSubscriptionsScheduledQueryKey(
  options: Parameters<typeof client.report.subscriptionsScheduled.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/subscriptionsScheduled', keyArgs] as const
}

export function getReportSubscriptionsScheduledQueryOptions(
  options: Parameters<typeof client.report.subscriptionsScheduled.get>[0],
) {
  return {
    queryKey: getReportSubscriptionsScheduledQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.subscriptionsScheduled.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportSubscriptionsScheduledQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getReportSubscriptionsScheduledQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.subscriptionsScheduled.get({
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

export function getReportSubscriptionsUpdatedQueryKey(
  options: Parameters<typeof client.report.subscriptionsUpdated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/subscriptionsUpdated', keyArgs] as const
}

export function getReportSubscriptionsUpdatedQueryOptions(
  options: Parameters<typeof client.report.subscriptionsUpdated.get>[0],
) {
  return {
    queryKey: getReportSubscriptionsUpdatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.subscriptionsUpdated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportSubscriptionsUpdatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsUpdated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportSubscriptionsUpdatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.subscriptionsUpdated.get({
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

export function getSettingsQueryKey() {
  return ['settings', '/settings'] as const
}

export function getSettingsQueryOptions(options: Parameters<typeof client.settings.get>[0]) {
  return {
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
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
  options: {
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
    options: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.post>[0]
            options: Parameters<typeof client.settings.post>[1]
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

export function getSubscriptionsGroupQueryKey() {
  return ['subscriptions-group', '/subscriptions-group'] as const
}

export function getSubscriptionsGroupQueryOptions(
  options: Parameters<(typeof client)['subscriptions-group']['get']>[0],
) {
  return {
    queryKey: getSubscriptionsGroupQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['subscriptions-group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsGroupQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group'].get({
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

export function getSubscriptionsGroupListQueryKey() {
  return ['subscriptions-group', '/subscriptions-group/list'] as const
}

export function getSubscriptionsGroupListQueryOptions(
  options: Parameters<(typeof client)['subscriptions-group']['list']['get']>[0],
) {
  return {
    queryKey: getSubscriptionsGroupListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group'].list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['subscriptions-group']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsGroupListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group'].list.get({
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

export function getSubscriptionsGroupNextPurchaseDateStrQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']['nextPurchase']>[0]>,
) {
  return [
    'subscriptions-group',
    '/subscriptions-group/nextPurchase/{dateStr}',
    toValue(params),
  ] as const
}

export function getSubscriptionsGroupNextPurchaseDateStrQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']['nextPurchase']>[0]>,
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsGroupNextPurchaseDateStrQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group']
        .nextPurchase(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']['nextPurchase']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupNextPurchaseDateStrQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsGroupNextPurchaseDateStrQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group']
          .nextPurchase(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionsGroupSimulateGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']['simulate']>[0]>,
) {
  return [
    'subscriptions-group',
    '/subscriptions-group/simulate/{groupId}',
    toValue(params),
  ] as const
}

export function getSubscriptionsGroupSimulateGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']['simulate']>[0]>,
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsGroupSimulateGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group']
        .simulate(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']['simulate']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupSimulateGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsGroupSimulateGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group']
          .simulate(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
) {
  return ['subscriptions-group', '/subscriptions-group/{groupId}', toValue(params)] as const
}

export function getSubscriptionsGroupGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsGroupGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsGroupGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group'](toValue(params)).get({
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

export function getPatchSubscriptionsGroupGroupIdMutationKey() {
  return ['subscriptions-group', '/subscriptions-group/{groupId}', 'PATCH'] as const
}

export function getPatchSubscriptionsGroupGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>) {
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
      const { data, error } = await client['subscriptions-group'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>) {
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
      const { data, error } = await client['subscriptions-group'](toValue(params)).additem.post(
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']>['additem']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['subscriptions-group']>['additem']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['subscriptions-group']>['additem']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
) {
  return [
    'subscriptions-group',
    '/subscriptions-group/{groupId}/addresses',
    toValue(params),
  ] as const
}

export function getSubscriptionsGroupGroupIdAddressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsGroupGroupIdAddressesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group'](toValue(params)).addresses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupGroupIdAddressesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsGroupGroupIdAddressesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group'](toValue(params)).addresses.get({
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>) {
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
      const { data, error } = await client['subscriptions-group'](toValue(params)).addresses.post(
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>) {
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
      const { data, error } = await client['subscriptions-group'](toValue(params)).cancel.patch(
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
) {
  return ['subscriptions-group', '/subscriptions-group/{groupId}/config', toValue(params)] as const
}

export function getSubscriptionsGroupGroupIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsGroupGroupIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group'](toValue(params)).config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupGroupIdConfigQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsGroupGroupIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group'](toValue(params)).config.get({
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

export function getSubscriptionsGroupGroupIdConversationMessageQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
) {
  return [
    'subscriptions-group',
    '/subscriptions-group/{groupId}/conversation-message',
    toValue(params),
  ] as const
}

export function getSubscriptionsGroupGroupIdConversationMessageQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsGroupGroupIdConversationMessageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group'](toValue(params))[
        'conversation-message'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupGroupIdConversationMessageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsGroupGroupIdConversationMessageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group'](toValue(params))[
          'conversation-message'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdFrequencyOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
) {
  return [
    'subscriptions-group',
    '/subscriptions-group/{groupId}/frequency-options',
    toValue(params),
  ] as const
}

export function getSubscriptionsGroupGroupIdFrequencyOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsGroupGroupIdFrequencyOptionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group'](toValue(params))[
        'frequency-options'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupGroupIdFrequencyOptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsGroupGroupIdFrequencyOptionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group'](toValue(params))[
          'frequency-options'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdPaymentSystemsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
) {
  return [
    'subscriptions-group',
    '/subscriptions-group/{groupId}/payment-systems',
    toValue(params),
  ] as const
}

export function getSubscriptionsGroupGroupIdPaymentSystemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsGroupGroupIdPaymentSystemsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group'](toValue(params))[
        'payment-systems'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupGroupIdPaymentSystemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsGroupGroupIdPaymentSystemsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group'](toValue(params))[
          'payment-systems'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionsGroupGroupIdWillCreateQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
) {
  return [
    'subscriptions-group',
    '/subscriptions-group/{groupId}/will-create',
    toValue(params),
  ] as const
}

export function getSubscriptionsGroupGroupIdWillCreateQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsGroupGroupIdWillCreateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscriptions-group'](toValue(params))[
        'will-create'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsGroupGroupIdWillCreateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsGroupGroupIdWillCreateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscriptions-group'](toValue(params))[
          'will-create'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['subscriptions-group']>['instances']>[0]
  >,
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
      const { data, error } = await client['subscriptions-group'](toValue(params))
        .instances(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscriptions-group']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['subscriptions-group']>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSubscriptionsListQueryOptions(
  options: Parameters<typeof client.subscriptions.list.get>[0],
) {
  return {
    queryKey: getSubscriptionsListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscriptions.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscriptions.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.subscriptions.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscriptions.list.get({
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

export function getSubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}', toValue(params)] as const
}

export function getSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsSubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
          ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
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
      queryKey: computed(() => getSubscriptionsSubscriptionIdQueryKey(params)),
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

export function getPatchSubscriptionsSubscriptionIdMutationKey() {
  return ['subscriptions', '/subscriptions/{subscriptionId}', 'PATCH'] as const
}

export function getPatchSubscriptionsSubscriptionIdMutationOptions<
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
    mutationKey: getPatchSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(toValue(params)).patch(body, options)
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client
        .subscriptions(toValue(params))
        .addresses.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client
        .subscriptions(toValue(params))
        .cancel.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
) {
  return [
    'subscriptions',
    '/subscriptions/{subscriptionId}/frequency-options',
    toValue(params),
  ] as const
}

export function getSubscriptionsSubscriptionIdFrequencyOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options: Parameters<ReturnType<typeof client.subscriptions>['frequency-options']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsSubscriptionIdFrequencyOptionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        ['frequency-options'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsSubscriptionIdFrequencyOptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsSubscriptionIdFrequencyOptionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          ['frequency-options'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
