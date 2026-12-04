import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createReportReportStatusReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.report.reportStatus>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.reportStatus>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportReportStatusReportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.report.reportStatus>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReportReportStatusReportIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createReportSubscriptionsByDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsByDate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportSubscriptionsByDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsByDate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportSubscriptionsByDateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createReportSubscriptionsByStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsByStatus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportSubscriptionsByStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsByStatus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportSubscriptionsByStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createReportSubscriptionsOrderByDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsOrderByDate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportSubscriptionsOrderByDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsOrderByDate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReportSubscriptionsOrderByDateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createReportSubscriptionsScheduled<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsScheduled.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportSubscriptionsScheduledQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsScheduled.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReportSubscriptionsScheduledQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createReportSubscriptionsUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.subscriptionsUpdated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportSubscriptionsUpdatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.subscriptionsUpdated.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportSubscriptionsUpdatedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.post>[0]
            options: Parameters<typeof client.settings.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSubscriptionsGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscriptions-group']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['subscriptions-group']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSubscriptionsGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSubscriptionsGroupList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscriptions-group']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsGroupListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['subscriptions-group']['list']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSubscriptionsGroupListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSubscriptionsGroupNextPurchaseDateStr<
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
  params: () => Parameters<(typeof client)['subscriptions-group']['nextPurchase']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsGroupNextPurchaseDateStrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']['nextPurchase']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsGroupNextPurchaseDateStrQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createSubscriptionsGroupSimulateGroupId<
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
  params: () => Parameters<(typeof client)['subscriptions-group']['simulate']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsGroupSimulateGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']['simulate']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsGroupSimulateGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSubscriptionsGroupGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsGroupGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsGroupGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPatchSubscriptionsGroupGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscriptions-group']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSubscriptionsGroupGroupIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSubscriptionsGroupGroupIdAdditem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['additem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscriptionsGroupGroupIdAdditemMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSubscriptionsGroupGroupIdAddresses<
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
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsGroupGroupIdAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['addresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsGroupGroupIdAddressesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSubscriptionsGroupGroupIdAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['addresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscriptionsGroupGroupIdAddressesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchSubscriptionsGroupGroupIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscriptions-group']>['cancel']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSubscriptionsGroupGroupIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSubscriptionsGroupGroupIdConfig<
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
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsGroupGroupIdConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['config']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsGroupGroupIdConfigQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSubscriptionsGroupGroupIdConversationMessage<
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
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']>['conversation-message']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsGroupGroupIdConversationMessageQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createSubscriptionsGroupGroupIdFrequencyOptions<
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
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']>['frequency-options']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsGroupGroupIdFrequencyOptionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createSubscriptionsGroupGroupIdPaymentSystems<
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
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSubscriptionsGroupGroupIdPaymentSystemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['subscriptions-group']>['payment-systems']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsGroupGroupIdPaymentSystemsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createSubscriptionsGroupGroupIdWillCreate<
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
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsGroupGroupIdWillCreateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['subscriptions-group']>['will-create']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsGroupGroupIdWillCreateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSubscriptionsGroupGroupidInstancesInstanceIdRetry<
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
  params: () => Parameters<(typeof client)['subscriptions-group']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['subscriptions-group']>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSubscriptionsGroupGroupidInstancesInstanceIdRetryMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSubscriptionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscriptions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.list.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscriptions.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSubscriptionsListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPatchSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSubscriptionsSubscriptionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSubscriptionsSubscriptionIdAddresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscriptionsSubscriptionIdAddressesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchSubscriptionsSubscriptionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['cancel']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSubscriptionsSubscriptionIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSubscriptionsSubscriptionIdFrequencyOptions<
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
  params: () => Parameters<typeof client.subscriptions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.subscriptions>['frequency-options']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsSubscriptionIdFrequencyOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subscriptions>['frequency-options']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSubscriptionsSubscriptionIdFrequencyOptionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
