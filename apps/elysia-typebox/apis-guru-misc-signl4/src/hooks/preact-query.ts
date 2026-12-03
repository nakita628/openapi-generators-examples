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

export function getAlertsKey() {
  return ['alerts'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getPrepaidKey() {
  return ['prepaid'] as const
}

export function getScriptsKey() {
  return ['scripts'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getPostAlertsMutationKey() {
  return ['alerts', '/alerts', 'POST'] as const
}

export function getPostAlertsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alerts.post>[0]
      options?: Parameters<typeof client.alerts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alerts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alerts.post>[0]
          options?: Parameters<typeof client.alerts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAlertsAcknowledgeAllMutationKey() {
  return ['alerts', '/alerts/acknowledgeAll', 'POST'] as const
}

export function getPostAlertsAcknowledgeAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.acknowledgeAll.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.acknowledgeAll.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alerts.acknowledgeAll.post>[0]
      options?: Parameters<typeof client.alerts.acknowledgeAll.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsAcknowledgeAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts.acknowledgeAll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsAcknowledgeAll<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.acknowledgeAll.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.alerts.acknowledgeAll.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.alerts.acknowledgeAll.post>[0]
          options?: Parameters<typeof client.alerts.acknowledgeAll.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsAcknowledgeAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAlertsAcknowledgeMultipleMutationKey() {
  return ['alerts', '/alerts/acknowledgeMultiple', 'POST'] as const
}

export function getPostAlertsAcknowledgeMultipleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.alerts.acknowledgeMultiple.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.alerts.acknowledgeMultiple.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.alerts.acknowledgeMultiple.post>[0]
      options?: Parameters<typeof client.alerts.acknowledgeMultiple.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsAcknowledgeMultipleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts.acknowledgeMultiple.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsAcknowledgeMultiple<
  TError = Exclude<
    Awaited<ReturnType<typeof client.alerts.acknowledgeMultiple.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.alerts.acknowledgeMultiple.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.alerts.acknowledgeMultiple.post>[0]
          options?: Parameters<typeof client.alerts.acknowledgeMultiple.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsAcknowledgeMultipleMutationOptions<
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

export function getPostAlertsCloseAllMutationKey() {
  return ['alerts', '/alerts/closeAll', 'POST'] as const
}

export function getPostAlertsCloseAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.closeAll.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.closeAll.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alerts.closeAll.post>[0]
      options?: Parameters<typeof client.alerts.closeAll.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsCloseAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts.closeAll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsCloseAll<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.closeAll.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alerts.closeAll.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alerts.closeAll.post>[0]
          options?: Parameters<typeof client.alerts.closeAll.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsCloseAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAlertsCloseMultipleMutationKey() {
  return ['alerts', '/alerts/closeMultiple', 'POST'] as const
}

export function getPostAlertsCloseMultipleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.closeMultiple.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.closeMultiple.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alerts.closeMultiple.post>[0]
      options?: Parameters<typeof client.alerts.closeMultiple.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsCloseMultipleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts.closeMultiple.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsCloseMultiple<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.closeMultiple.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.alerts.closeMultiple.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.alerts.closeMultiple.post>[0]
          options?: Parameters<typeof client.alerts.closeMultiple.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsCloseMultipleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAlertsPagedMutationKey() {
  return ['alerts', '/alerts/paged', 'POST'] as const
}

export function getPostAlertsPagedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.paged.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.paged.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alerts.paged.post>[0]
      options?: Parameters<typeof client.alerts.paged.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsPagedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts.paged.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsPaged<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.paged.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alerts.paged.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alerts.paged.post>[0]
          options?: Parameters<typeof client.alerts.paged.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsPagedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAlertsReportQueryKey(options?: Parameters<typeof client.alerts.report.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alerts', '/alerts/report', keyArgs] as const
}

export function getAlertsReportQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.report.get>>['error'], null>,
>(options?: Parameters<typeof client.alerts.report.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.report.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsReportQueryKey>
  >({
    queryKey: getAlertsReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAlertsReport<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.report.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.alerts.report.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAlertsReportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAlertsReport<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.report.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.alerts.report.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAlertsReportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAlertsUndoAcknowledgeMultipleMutationKey() {
  return ['alerts', '/alerts/undoAcknowledgeMultiple', 'POST'] as const
}

export function getPostAlertsUndoAcknowledgeMultipleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.alerts.undoAcknowledgeMultiple.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.alerts.undoAcknowledgeMultiple.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.alerts.undoAcknowledgeMultiple.post>[0]
      options?: Parameters<typeof client.alerts.undoAcknowledgeMultiple.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsUndoAcknowledgeMultipleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts.undoAcknowledgeMultiple.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsUndoAcknowledgeMultiple<
  TError = Exclude<
    Awaited<ReturnType<typeof client.alerts.undoAcknowledgeMultiple.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.alerts.undoAcknowledgeMultiple.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.alerts.undoAcknowledgeMultiple.post>[0]
          options?: Parameters<typeof client.alerts.undoAcknowledgeMultiple.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsUndoAcknowledgeMultipleMutationOptions<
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

export function getPostAlertsUndoCloseMultipleMutationKey() {
  return ['alerts', '/alerts/undoCloseMultiple', 'POST'] as const
}

export function getPostAlertsUndoCloseMultipleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.undoCloseMultiple.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.alerts.undoCloseMultiple.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.alerts.undoCloseMultiple.post>[0]
      options?: Parameters<typeof client.alerts.undoCloseMultiple.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsUndoCloseMultipleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts.undoCloseMultiple.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsUndoCloseMultiple<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.undoCloseMultiple.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.alerts.undoCloseMultiple.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.alerts.undoCloseMultiple.post>[0]
          options?: Parameters<typeof client.alerts.undoCloseMultiple.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsUndoCloseMultipleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAlertsAlertIdQueryKey(params: Parameters<typeof client.alerts>[0]) {
  return ['alerts', '/alerts/{alertId}', params] as const
}

export function getAlertsAlertIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: Parameters<ReturnType<typeof client.alerts>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsAlertIdQueryKey>
  >({
    queryKey: getAlertsAlertIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .alerts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAlertsAlertId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAlertsAlertIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAlertsAlertId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAlertsAlertIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAlertsAlertIdAcknowledgeMutationKey() {
  return ['alerts', '/alerts/{alertId}/acknowledge', 'POST'] as const
}

export function getPostAlertsAlertIdAcknowledgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['acknowledge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['acknowledge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.alerts>['acknowledge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.alerts>['acknowledge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsAlertIdAcknowledgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts(params).acknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsAlertIdAcknowledge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['acknowledge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['acknowledge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.alerts>['acknowledge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.alerts>['acknowledge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsAlertIdAcknowledgeMutationOptions<TError, TOnMutateResult>(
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

export function getPostAlertsAlertIdAnnotateMutationKey() {
  return ['alerts', '/alerts/{alertId}/annotate', 'POST'] as const
}

export function getPostAlertsAlertIdAnnotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['annotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.alerts>['annotate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.alerts>['annotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsAlertIdAnnotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts(params).annotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsAlertIdAnnotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['annotate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.alerts>['annotate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.alerts>['annotate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsAlertIdAnnotateMutationOptions<TError, TOnMutateResult>(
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

export function getAlertsAlertIdAnnotationsQueryKey(params: Parameters<typeof client.alerts>[0]) {
  return ['alerts', '/alerts/{alertId}/annotations', params] as const
}

export function getAlertsAlertIdAnnotationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: Parameters<ReturnType<typeof client.alerts>['annotations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['annotations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsAlertIdAnnotationsQueryKey>
  >({
    queryKey: getAlertsAlertIdAnnotationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .alerts(params)
        .annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAlertsAlertIdAnnotations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['annotations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdAnnotationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAlertsAlertIdAnnotationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAlertsAlertIdAnnotations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['annotations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdAnnotationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAlertsAlertIdAnnotationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAlertsAlertIdAttachmentsQueryKey(params: Parameters<typeof client.alerts>[0]) {
  return ['alerts', '/alerts/{alertId}/attachments', params] as const
}

export function getAlertsAlertIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: Parameters<ReturnType<typeof client.alerts>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsAlertIdAttachmentsQueryKey>
  >({
    queryKey: getAlertsAlertIdAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .alerts(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAlertsAlertIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAlertsAlertIdAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAlertsAlertIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAlertsAlertIdAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAlertsAlertIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.alerts>[0],
  params2: Parameters<ReturnType<typeof client.alerts>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'alerts',
    '/alerts/{alertId}/attachments/{attachmentId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAlertsAlertIdAttachmentsAttachmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  params2: Parameters<ReturnType<typeof client.alerts>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsAlertIdAttachmentsAttachmentIdQueryKey>
  >({
    queryKey: getAlertsAlertIdAttachmentsAttachmentIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .alerts(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAlertsAlertIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  params2: Parameters<ReturnType<typeof client.alerts>['attachments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdAttachmentsAttachmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAlertsAlertIdAttachmentsAttachmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAlertsAlertIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  params2: Parameters<ReturnType<typeof client.alerts>['attachments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdAttachmentsAttachmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.alerts>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAlertsAlertIdAttachmentsAttachmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAlertsAlertIdCloseMutationKey() {
  return ['alerts', '/alerts/{alertId}/close', 'POST'] as const
}

export function getPostAlertsAlertIdCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['close']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.alerts>['close']['post']>[0]
      options?: Parameters<ReturnType<typeof client.alerts>['close']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsAlertIdCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts(params).close.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsAlertIdClose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['close']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.alerts>['close']['post']>[0]
          options?: Parameters<ReturnType<typeof client.alerts>['close']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsAlertIdCloseMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAlertsAlertIdNotificationsQueryKey(params: Parameters<typeof client.alerts>[0]) {
  return ['alerts', '/alerts/{alertId}/notifications', params] as const
}

export function getAlertsAlertIdNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: Parameters<ReturnType<typeof client.alerts>['notifications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['notifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsAlertIdNotificationsQueryKey>
  >({
    queryKey: getAlertsAlertIdNotificationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .alerts(params)
        .notifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAlertsAlertIdNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAlertsAlertIdNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAlertsAlertIdNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAlertsAlertIdNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAlertsAlertIdOverviewQueryKey(params: Parameters<typeof client.alerts>[0]) {
  return ['alerts', '/alerts/{alertId}/overview', params] as const
}

export function getAlertsAlertIdOverviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['overview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: Parameters<ReturnType<typeof client.alerts>['overview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['overview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsAlertIdOverviewQueryKey>
  >({
    queryKey: getAlertsAlertIdOverviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .alerts(params)
        .overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAlertsAlertIdOverview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['overview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['overview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['overview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAlertsAlertIdOverviewQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAlertsAlertIdOverview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['overview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['overview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['overview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAlertsAlertIdOverviewQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAlertsAlertIdUndoAcknowledgeMutationKey() {
  return ['alerts', '/alerts/{alertId}/undoAcknowledge', 'POST'] as const
}

export function getPostAlertsAlertIdUndoAcknowledgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['undoAcknowledge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['undoAcknowledge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.alerts>['undoAcknowledge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.alerts>['undoAcknowledge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsAlertIdUndoAcknowledgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts(params).undoAcknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsAlertIdUndoAcknowledge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['undoAcknowledge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['undoAcknowledge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.alerts>['undoAcknowledge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.alerts>['undoAcknowledge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsAlertIdUndoAcknowledgeMutationOptions<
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

export function getPostAlertsAlertIdUndoCloseMutationKey() {
  return ['alerts', '/alerts/{alertId}/undoClose', 'POST'] as const
}

export function getPostAlertsAlertIdUndoCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['undoClose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['undoClose']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.alerts>['undoClose']['post']>[0]
      options?: Parameters<ReturnType<typeof client.alerts>['undoClose']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsAlertIdUndoCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts(params).undoClose.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlertsAlertIdUndoClose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['undoClose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['undoClose']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.alerts>['undoClose']['post']>[0]
          options?: Parameters<ReturnType<typeof client.alerts>['undoClose']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsAlertIdUndoCloseMutationOptions<TError, TOnMutateResult>(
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

export function getCategoriesImagesQueryKey() {
  return ['categories', '/categories/images'] as const
}

export function getCategoriesImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.categories.images.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.images.get>>['error'], null>,
>(options?: Parameters<typeof client.categories.images.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.images.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesImagesQueryKey>
  >({
    queryKey: getCategoriesImagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.categories.images.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.images.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.images.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.categories.images.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.images.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.images.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCategoriesTeamIdQueryKey(params: Parameters<typeof client.categories>[0]) {
  return ['categories', '/categories/{teamId}', params] as const
}

export function getCategoriesTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesTeamIdQueryKey>
  >({
    queryKey: getCategoriesTeamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCategoriesTeamIdMutationKey() {
  return ['categories', '/categories/{teamId}', 'POST'] as const
}

export function getPostCategoriesTeamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.categories>['post']>[0]
      options?: Parameters<ReturnType<typeof client.categories>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoriesTeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCategoriesTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.categories>['post']>[0]
          options?: Parameters<ReturnType<typeof client.categories>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCategoriesTeamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCategoriesTeamIdMetricsQueryKey(
  params: Parameters<typeof client.categories>[0],
) {
  return ['categories', '/categories/{teamId}/metrics', params] as const
}

export function getCategoriesTeamIdMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesTeamIdMetricsQueryKey>
  >({
    queryKey: getCategoriesTeamIdMetricsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesTeamIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTeamIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCategoriesTeamIdMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCategoriesTeamIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTeamIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCategoriesTeamIdMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCategoriesTeamIdCategoryIdQueryKey(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
) {
  return ['categories', '/categories/{teamId}/{categoryId}', params, params2] as const
}

export function getCategoriesTeamIdCategoryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesTeamIdCategoryIdQueryKey>
  >({
    queryKey: getCategoriesTeamIdCategoryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesTeamIdCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTeamIdCategoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCategoriesTeamIdCategoryIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCategoriesTeamIdCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTeamIdCategoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCategoriesTeamIdCategoryIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCategoriesTeamIdCategoryIdMutationKey() {
  return ['categories', '/categories/{teamId}/{categoryId}', 'PUT'] as const
}

export function getPutCategoriesTeamIdCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.categories>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCategoriesTeamIdCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCategoriesTeamIdCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.categories>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCategoriesTeamIdCategoryIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteCategoriesTeamIdCategoryIdMutationKey() {
  return ['categories', '/categories/{teamId}/{categoryId}', 'DELETE'] as const
}

export function getDeleteCategoriesTeamIdCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.categories>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCategoriesTeamIdCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCategoriesTeamIdCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.categories>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCategoriesTeamIdCategoryIdMutationOptions<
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

export function getCategoriesTeamIdCategoryIdMetricsQueryKey(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
) {
  return ['categories', '/categories/{teamId}/{categoryId}/metrics', params, params2] as const
}

export function getCategoriesTeamIdCategoryIdMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesTeamIdCategoryIdMetricsQueryKey>
  >({
    queryKey: getCategoriesTeamIdCategoryIdMetricsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)(params2)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesTeamIdCategoryIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTeamIdCategoryIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCategoriesTeamIdCategoryIdMetricsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCategoriesTeamIdCategoryIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTeamIdCategoryIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCategoriesTeamIdCategoryIdMetricsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCategoriesTeamIdCategoryIdSubscriptionsQueryKey(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
) {
  return ['categories', '/categories/{teamId}/{categoryId}/subscriptions', params, params2] as const
}

export function getCategoriesTeamIdCategoryIdSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesTeamIdCategoryIdSubscriptionsQueryKey>
  >({
    queryKey: getCategoriesTeamIdCategoryIdSubscriptionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)(params2)
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesTeamIdCategoryIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTeamIdCategoryIdSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCategoriesTeamIdCategoryIdSubscriptionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCategoriesTeamIdCategoryIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTeamIdCategoryIdSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.categories>>['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCategoriesTeamIdCategoryIdSubscriptionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCategoriesTeamIdCategoryIdSubscriptionsMutationKey() {
  return ['categories', '/categories/{teamId}/{categoryId}/subscriptions', 'POST'] as const
}

export function getPostCategoriesTeamIdCategoryIdSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.categories>>['subscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoriesTeamIdCategoryIdSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .categories(params)(params2)
        .subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCategoriesTeamIdCategoryIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.categories>>['subscriptions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.categories>>['subscriptions']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.categories>>['subscriptions']['post']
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
  const mutationDefaults = getPostCategoriesTeamIdCategoryIdSubscriptionsMutationOptions<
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

export function getPostEventsPagedMutationKey() {
  return ['events', '/events/paged', 'POST'] as const
}

export function getPostEventsPagedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.paged.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.paged.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.paged.post>[0]
      options?: Parameters<typeof client.events.paged.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsPagedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.paged.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsPaged<
  TError = Exclude<Awaited<ReturnType<typeof client.events.paged.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.paged.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.paged.post>[0]
          options?: Parameters<typeof client.events.paged.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsPagedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsEventIdOverviewQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{eventId}/overview', params] as const
}

export function getEventsEventIdOverviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['overview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['overview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['overview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdOverviewQueryKey>
  >({
    queryKey: getEventsEventIdOverviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsEventIdOverview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['overview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['overview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['overview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventsEventIdOverviewQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventsEventIdOverview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['overview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['overview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['overview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventsEventIdOverviewQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventsEventIdParametersQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{eventId}/parameters', params] as const
}

export function getEventsEventIdParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['parameters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['parameters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['parameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdParametersQueryKey>
  >({
    queryKey: getEventsEventIdParametersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .parameters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsEventIdParameters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['parameters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['parameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventsEventIdParametersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventsEventIdParameters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['parameters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['parameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventsEventIdParametersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPrepaidBalanceQueryKey() {
  return ['prepaid', '/prepaid/balance'] as const
}

export function getPrepaidBalanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.prepaid.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.balance.get>>['error'], null>,
>(options?: Parameters<typeof client.prepaid.balance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.prepaid.balance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPrepaidBalanceQueryKey>
  >({
    queryKey: getPrepaidBalanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prepaid.balance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrepaidBalance<
  TData = Extract<Awaited<ReturnType<typeof client.prepaid.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.balance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prepaid.balance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaidBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prepaid.balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPrepaidBalanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePrepaidBalance<
  TData = Extract<Awaited<ReturnType<typeof client.prepaid.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.balance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prepaid.balance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaidBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prepaid.balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPrepaidBalanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPrepaidSettingsQueryKey() {
  return ['prepaid', '/prepaid/settings'] as const
}

export function getPrepaidSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.prepaid.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.prepaid.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.prepaid.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPrepaidSettingsQueryKey>
  >({
    queryKey: getPrepaidSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prepaid.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrepaidSettings<
  TData = Extract<Awaited<ReturnType<typeof client.prepaid.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prepaid.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaidSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prepaid.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPrepaidSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePrepaidSettings<
  TData = Extract<Awaited<ReturnType<typeof client.prepaid.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prepaid.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaidSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prepaid.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPrepaidSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPrepaidSettingsMutationKey() {
  return ['prepaid', '/prepaid/settings', 'PUT'] as const
}

export function getPutPrepaidSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prepaid.settings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prepaid.settings.put>[0]
      options?: Parameters<typeof client.prepaid.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPrepaidSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prepaid.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPrepaidSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.prepaid.settings.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.prepaid.settings.put>[0]
          options?: Parameters<typeof client.prepaid.settings.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPrepaidSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPrepaidTransactionsQueryKey() {
  return ['prepaid', '/prepaid/transactions'] as const
}

export function getPrepaidTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.prepaid.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.prepaid.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.prepaid.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPrepaidTransactionsQueryKey>
  >({
    queryKey: getPrepaidTransactionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prepaid.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrepaidTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.prepaid.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.prepaid.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaidTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prepaid.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPrepaidTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePrepaidTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.prepaid.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prepaid.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.prepaid.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrepaidTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prepaid.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPrepaidTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScriptsInstancesQueryKey(
  options?: Parameters<typeof client.scripts.instances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts/instances', keyArgs] as const
}

export function getScriptsInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.scripts.instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.instances.get>>['error'], null>,
>(options?: Parameters<typeof client.scripts.instances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scripts.instances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsInstancesQueryKey>
  >({
    queryKey: getScriptsInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsInstances<
  TData = Extract<
    Awaited<ReturnType<typeof client.scripts.instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.instances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScriptsInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScriptsInstances<
  TData = Extract<
    Awaited<ReturnType<typeof client.scripts.instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.instances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScriptsInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostScriptsInstancesMutationKey() {
  return ['scripts', '/scripts/instances', 'POST'] as const
}

export function getPostScriptsInstancesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.instances.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scripts.instances.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scripts.instances.post>[0]
      options?: Parameters<typeof client.scripts.instances.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScriptsInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scripts.instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScriptsInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.instances.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.instances.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.scripts.instances.post>[0]
          options?: Parameters<typeof client.scripts.instances.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScriptsInstancesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScriptsInstancesInstanceIdQueryKey(
  params: Parameters<typeof client.scripts.instances>[0],
) {
  return ['scripts', '/scripts/instances/{instanceId}', params] as const
}

export function getScriptsInstancesInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.instances>[0],
  options?: Parameters<ReturnType<typeof client.scripts.instances>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsInstancesInstanceIdQueryKey>
  >({
    queryKey: getScriptsInstancesInstanceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts
        .instances(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsInstancesInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.instances>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsInstancesInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts.instances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScriptsInstancesInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScriptsInstancesInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.instances>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsInstancesInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts.instances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScriptsInstancesInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutScriptsInstancesInstanceIdMutationKey() {
  return ['scripts', '/scripts/instances/{instanceId}', 'PUT'] as const
}

export function getPutScriptsInstancesInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scripts.instances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scripts.instances>['put']>[0]
      options?: Parameters<ReturnType<typeof client.scripts.instances>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScriptsInstancesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scripts.instances(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScriptsInstancesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scripts.instances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scripts.instances>['put']>[0]
          options?: Parameters<ReturnType<typeof client.scripts.instances>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutScriptsInstancesInstanceIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteScriptsInstancesInstanceIdMutationKey() {
  return ['scripts', '/scripts/instances/{instanceId}', 'DELETE'] as const
}

export function getDeleteScriptsInstancesInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scripts.instances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scripts.instances>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.scripts.instances>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScriptsInstancesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scripts.instances(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScriptsInstancesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scripts.instances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scripts.instances>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.scripts.instances>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScriptsInstancesInstanceIdMutationOptions<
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

export function getPutScriptsInstancesInstanceIdDataMutationKey() {
  return ['scripts', '/scripts/instances/{instanceId}/data', 'PUT'] as const
}

export function getPutScriptsInstancesInstanceIdDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['data']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scripts.instances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['data']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scripts.instances>['data']['put']>[0]
      options?: Parameters<ReturnType<typeof client.scripts.instances>['data']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScriptsInstancesInstanceIdDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scripts.instances(params).data.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScriptsInstancesInstanceIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['data']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scripts.instances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['data']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scripts.instances>['data']['put']>[0]
          options?: Parameters<ReturnType<typeof client.scripts.instances>['data']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutScriptsInstancesInstanceIdDataMutationOptions<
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

export function getPostScriptsInstancesInstanceIdDisableMutationKey() {
  return ['scripts', '/scripts/instances/{instanceId}/disable', 'POST'] as const
}

export function getPostScriptsInstancesInstanceIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scripts.instances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scripts.instances>['disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scripts.instances>['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScriptsInstancesInstanceIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scripts.instances(params).disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScriptsInstancesInstanceIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scripts.instances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scripts.instances>['disable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scripts.instances>['disable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScriptsInstancesInstanceIdDisableMutationOptions<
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

export function getPostScriptsInstancesInstanceIdEnableMutationKey() {
  return ['scripts', '/scripts/instances/{instanceId}/enable', 'POST'] as const
}

export function getPostScriptsInstancesInstanceIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scripts.instances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scripts.instances>['enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scripts.instances>['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScriptsInstancesInstanceIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scripts.instances(params).enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScriptsInstancesInstanceIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scripts.instances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.instances>['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scripts.instances>['enable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scripts.instances>['enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScriptsInstancesInstanceIdEnableMutationOptions<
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

export function getScriptsInventoryQueryKey() {
  return ['scripts', '/scripts/inventory'] as const
}

export function getScriptsInventoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.scripts.inventory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.inventory.get>>['error'], null>,
>(options?: Parameters<typeof client.scripts.inventory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scripts.inventory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsInventoryQueryKey>
  >({
    queryKey: getScriptsInventoryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts.inventory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsInventory<
  TData = Extract<
    Awaited<ReturnType<typeof client.scripts.inventory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.inventory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.inventory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsInventoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.inventory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScriptsInventoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScriptsInventory<
  TData = Extract<
    Awaited<ReturnType<typeof client.scripts.inventory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.inventory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.inventory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsInventoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.inventory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScriptsInventoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScriptsInventoryParsedQueryKey(
  options?: Parameters<typeof client.scripts.inventory.parsed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts/inventory/parsed', keyArgs] as const
}

export function getScriptsInventoryParsedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.scripts.inventory.parsed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.inventory.parsed.get>>['error'], null>,
>(options?: Parameters<typeof client.scripts.inventory.parsed.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.scripts.inventory.parsed.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsInventoryParsedQueryKey>
  >({
    queryKey: getScriptsInventoryParsedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts.inventory.parsed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsInventoryParsed<
  TData = Extract<
    Awaited<ReturnType<typeof client.scripts.inventory.parsed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.inventory.parsed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.scripts.inventory.parsed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsInventoryParsedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.inventory.parsed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScriptsInventoryParsedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScriptsInventoryParsed<
  TData = Extract<
    Awaited<ReturnType<typeof client.scripts.inventory.parsed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.inventory.parsed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.scripts.inventory.parsed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsInventoryParsedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.inventory.parsed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScriptsInventoryParsedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScriptsInventoryParsedScriptIdQueryKey(
  params: Parameters<typeof client.scripts.inventory.parsed>[0],
  options?: Parameters<ReturnType<typeof client.scripts.inventory.parsed>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts/inventory/parsed/{scriptId}', params, keyArgs] as const
}

export function getScriptsInventoryParsedScriptIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.inventory.parsed>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.inventory.parsed>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.inventory.parsed>[0],
  options?: Parameters<ReturnType<typeof client.scripts.inventory.parsed>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts.inventory.parsed>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsInventoryParsedScriptIdQueryKey>
  >({
    queryKey: getScriptsInventoryParsedScriptIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts.inventory
        .parsed(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsInventoryParsedScriptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.inventory.parsed>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.inventory.parsed>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.inventory.parsed>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.inventory.parsed>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsInventoryParsedScriptIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts.inventory.parsed>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScriptsInventoryParsedScriptIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScriptsInventoryParsedScriptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.inventory.parsed>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.inventory.parsed>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.inventory.parsed>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.inventory.parsed>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsInventoryParsedScriptIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts.inventory.parsed>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScriptsInventoryParsedScriptIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsQueryKey() {
  return ['subscriptions', '/subscriptions'] as const
}

export function getSubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsQueryKey>
  >({
    queryKey: getSubscriptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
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
        .get({ ...options, fetch: { ...options?.fetch, signal } })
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
  options?: {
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
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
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
  options?: {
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
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsSubscriptionIdChannelPricesQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}/channelPrices', params] as const
}

export function getSubscriptionsSubscriptionIdChannelPricesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['channelPrices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['channelPrices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['channelPrices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['channelPrices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdChannelPricesQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdChannelPricesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .channelPrices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSubscriptionIdChannelPrices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['channelPrices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['channelPrices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['channelPrices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdChannelPricesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['channelPrices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsSubscriptionIdChannelPricesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSubscriptionIdChannelPrices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['channelPrices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['channelPrices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['channelPrices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdChannelPricesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['channelPrices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdChannelPricesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsSubscriptionIdFeaturesQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}/features', params] as const
}

export function getSubscriptionsSubscriptionIdFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['features']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['features']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdFeaturesQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdFeaturesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSubscriptionIdFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['features']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsSubscriptionIdFeaturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSubscriptionIdFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['features']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdFeaturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsSubscriptionIdPrepaidBalanceQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}/prepaidBalance', params] as const
}

export function getSubscriptionsSubscriptionIdPrepaidBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdPrepaidBalanceQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdPrepaidBalanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .prepaidBalance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSubscriptionIdPrepaidBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdPrepaidBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsSubscriptionIdPrepaidBalanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSubscriptionIdPrepaidBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdPrepaidBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdPrepaidBalanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsSubscriptionIdPrepaidSettingsQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}/prepaidSettings', params] as const
}

export function getSubscriptionsSubscriptionIdPrepaidSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdPrepaidSettingsQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdPrepaidSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .prepaidSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSubscriptionIdPrepaidSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdPrepaidSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsSubscriptionIdPrepaidSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSubscriptionIdPrepaidSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdPrepaidSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdPrepaidSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSubscriptionsSubscriptionIdPrepaidSettingsMutationKey() {
  return ['subscriptions', '/subscriptions/{subscriptionId}/prepaidSettings', 'PUT'] as const
}

export function getPutSubscriptionsSubscriptionIdPrepaidSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['prepaidSettings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidSettings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsSubscriptionIdPrepaidSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).prepaidSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsSubscriptionIdPrepaidSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidSettings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['prepaidSettings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidSettings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSubscriptionsSubscriptionIdPrepaidSettingsMutationOptions<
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

export function getSubscriptionsSubscriptionIdPrepaidTransactionsQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}/prepaidTransactions', params] as const
}

export function getSubscriptionsSubscriptionIdPrepaidTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdPrepaidTransactionsQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdPrepaidTransactionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .prepaidTransactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSubscriptionIdPrepaidTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdPrepaidTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsSubscriptionIdPrepaidTransactionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSubscriptionIdPrepaidTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdPrepaidTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['prepaidTransactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdPrepaidTransactionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSubscriptionsSubscriptionIdProfileMutationKey() {
  return ['subscriptions', '/subscriptions/{subscriptionId}/profile', 'PUT'] as const
}

export function getPutSubscriptionsSubscriptionIdProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['profile']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['profile']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['profile']['put']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['profile']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsSubscriptionIdProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).profile.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsSubscriptionIdProfile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['profile']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['profile']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['profile']['put']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['profile']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSubscriptionsSubscriptionIdProfileMutationOptions<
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

export function getSubscriptionsSubscriptionIdTeamsQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}/teams', params] as const
}

export function getSubscriptionsSubscriptionIdTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdTeamsQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdTeamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSubscriptionIdTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsSubscriptionIdTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSubscriptionIdTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSubscriptionsSubscriptionIdUserLicensesQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}/userLicenses', params] as const
}

export function getSubscriptionsSubscriptionIdUserLicensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['userLicenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['userLicenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['userLicenses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['userLicenses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdUserLicensesQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdUserLicensesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .userLicenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSubscriptionIdUserLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['userLicenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['userLicenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['userLicenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdUserLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['userLicenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsSubscriptionIdUserLicensesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSubscriptionIdUserLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['userLicenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['userLicenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['userLicenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdUserLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['userLicenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdUserLicensesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsQueryKey() {
  return ['teams', '/teams'] as const
}

export function getTeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsQueryKey>
  >({
    queryKey: getTeamsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamsTeamIdQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}', params] as const
}

export function getTeamsTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdQueryKey>
  >({
    queryKey: getTeamsTeamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamsTeamIdAlertReportsQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}/alertReports', params] as const
}

export function getTeamsTeamIdAlertReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['alertReports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['alertReports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdAlertReportsQueryKey>
  >({
    queryKey: getTeamsTeamIdAlertReportsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .alertReports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdAlertReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['alertReports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdAlertReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['alertReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdAlertReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdAlertReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['alertReports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdAlertReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['alertReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdAlertReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamIdAlertReportsFileNameQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['alertReports']>[0],
) {
  return ['teams', '/teams/{teamId}/alertReports/{fileName}', params, params2] as const
}

export function getTeamsTeamIdAlertReportsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['alertReports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdAlertReportsFileNameQueryKey>
  >({
    queryKey: getTeamsTeamIdAlertReportsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .alertReports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdAlertReportsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['alertReports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdAlertReportsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdAlertReportsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdAlertReportsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['alertReports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdAlertReportsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>['alertReports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdAlertReportsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamIdAlertSettingsQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}/alertSettings', params] as const
}

export function getTeamsTeamIdAlertSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['alertSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdAlertSettingsQueryKey>
  >({
    queryKey: getTeamsTeamIdAlertSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .alertSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdAlertSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdAlertSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['alertSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdAlertSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdAlertSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdAlertSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['alertSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdAlertSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTeamsTeamIdAlertSettingsMutationKey() {
  return ['teams', '/teams/{teamId}/alertSettings', 'POST'] as const
}

export function getPostTeamsTeamIdAlertSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['alertSettings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['alertSettings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamIdAlertSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).alertSettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamIdAlertSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['alertSettings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['alertSettings']['post']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['alertSettings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamIdAlertSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getTeamsTeamIdDutyReportsQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}/dutyReports', params] as const
}

export function getTeamsTeamIdDutyReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutyReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutyReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['dutyReports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['dutyReports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdDutyReportsQueryKey>
  >({
    queryKey: getTeamsTeamIdDutyReportsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .dutyReports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdDutyReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutyReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutyReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['dutyReports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdDutyReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['dutyReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdDutyReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdDutyReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutyReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutyReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['dutyReports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdDutyReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['dutyReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdDutyReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamIdDutyReportsFileNameQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['dutyReports']>[0],
) {
  return ['teams', '/teams/{teamId}/dutyReports/{fileName}', params, params2] as const
}

export function getTeamsTeamIdDutyReportsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['dutyReports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdDutyReportsFileNameQueryKey>
  >({
    queryKey: getTeamsTeamIdDutyReportsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .dutyReports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdDutyReportsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['dutyReports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdDutyReportsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdDutyReportsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdDutyReportsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['dutyReports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdDutyReportsFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>['dutyReports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdDutyReportsFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamIdDutysummaryQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['dutysummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{teamId}/dutysummary', params, keyArgs] as const
}

export function getTeamsTeamIdDutysummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutysummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutysummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['dutysummary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['dutysummary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdDutysummaryQueryKey>
  >({
    queryKey: getTeamsTeamIdDutysummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .dutysummary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdDutysummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutysummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutysummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['dutysummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdDutysummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['dutysummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdDutysummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdDutysummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutysummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['dutysummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['dutysummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdDutysummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['dutysummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdDutysummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamIdEventSourcesQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}/eventSources', params] as const
}

export function getTeamsTeamIdEventSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['eventSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['eventSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['eventSources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['eventSources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdEventSourcesQueryKey>
  >({
    queryKey: getTeamsTeamIdEventSourcesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .eventSources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdEventSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['eventSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['eventSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['eventSources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdEventSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['eventSources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdEventSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdEventSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['eventSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['eventSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['eventSources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdEventSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['eventSources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdEventSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamIdMembershipsQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}/memberships', params] as const
}

export function getTeamsTeamIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdMembershipsQueryKey>
  >({
    queryKey: getTeamsTeamIdMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTeamsTeamIdMembershipsMutationKey() {
  return ['teams', '/teams/{teamId}/memberships', 'POST'] as const
}

export function getPostTeamsTeamIdMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamIdMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamIdMembershipsMutationOptions<TError, TOnMutateResult>(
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

export function getPostTeamsTeamIdMembershipsResendInviteMailMutationKey() {
  return ['teams', '/teams/{teamId}/memberships/resendInviteMail', 'POST'] as const
}

export function getPostTeamsTeamIdMembershipsResendInviteMailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.teams>['memberships']['resendInviteMail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.teams>['memberships']['resendInviteMail']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.teams>['memberships']['resendInviteMail']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.teams>['memberships']['resendInviteMail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamIdMembershipsResendInviteMailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .teams(params)
        .memberships.resendInviteMail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamIdMembershipsResendInviteMail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.teams>['memberships']['resendInviteMail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.teams>['memberships']['resendInviteMail']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.teams>['memberships']['resendInviteMail']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.teams>['memberships']['resendInviteMail']['post']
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
  const mutationDefaults = getPostTeamsTeamIdMembershipsResendInviteMailMutationOptions<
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

export function getPutTeamsTeamIdMembershipsUserIdMutationKey() {
  return ['teams', '/teams/{teamId}/memberships/{userId}', 'PUT'] as const
}

export function getPutTeamsTeamIdMembershipsUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamsTeamIdMembershipsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).memberships(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamsTeamIdMembershipsUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTeamsTeamIdMembershipsUserIdMutationOptions<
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

export function getDeleteTeamsTeamIdMembershipsUserIdMutationKey() {
  return ['teams', '/teams/{teamId}/memberships/{userId}', 'DELETE'] as const
}

export function getDeleteTeamsTeamIdMembershipsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamsTeamIdMembershipsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).memberships(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamsTeamIdMembershipsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']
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
  const mutationDefaults = getDeleteTeamsTeamIdMembershipsUserIdMutationOptions<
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

export function getPutTeamsTeamIdProfileMutationKey() {
  return ['teams', '/teams/{teamId}/profile', 'PUT'] as const
}

export function getPutTeamsTeamIdProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['profile']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['profile']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['profile']['put']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['profile']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamsTeamIdProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).profile.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamsTeamIdProfile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['profile']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['profile']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['profile']['put']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['profile']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTeamsTeamIdProfileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamsTeamIdSchedulesQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{teamId}/schedules', params, keyArgs] as const
}

export function getTeamsTeamIdSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['schedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdSchedulesQueryKey>
  >({
    queryKey: getTeamsTeamIdSchedulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTeamsTeamIdSchedulesMutationKey() {
  return ['teams', '/teams/{teamId}/schedules', 'POST'] as const
}

export function getPostTeamsTeamIdSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['schedules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['schedules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamIdSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['schedules']['post']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['schedules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamIdSchedulesMutationOptions<TError, TOnMutateResult>(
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

export function getPostTeamsTeamIdSchedulesDeleteRangeMutationKey() {
  return ['teams', '/teams/{teamId}/schedules/deleteRange', 'POST'] as const
}

export function getPostTeamsTeamIdSchedulesDeleteRangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.teams>['schedules']['deleteRange']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['deleteRange']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['schedules']['deleteRange']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['schedules']['deleteRange']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamIdSchedulesDeleteRangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).schedules.deleteRange.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamIdSchedulesDeleteRange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.teams>['schedules']['deleteRange']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['deleteRange']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['schedules']['deleteRange']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.teams>['schedules']['deleteRange']['post']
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
  const mutationDefaults = getPostTeamsTeamIdSchedulesDeleteRangeMutationOptions<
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

export function getPostTeamsTeamIdSchedulesMultipleMutationKey() {
  return ['teams', '/teams/{teamId}/schedules/multiple', 'POST'] as const
}

export function getPostTeamsTeamIdSchedulesMultipleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['multiple']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['multiple']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['schedules']['multiple']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['schedules']['multiple']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamIdSchedulesMultipleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).schedules.multiple.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamIdSchedulesMultiple<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['multiple']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['schedules']['multiple']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['schedules']['multiple']['post']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['schedules']['multiple']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamIdSchedulesMultipleMutationOptions<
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

export function getDeleteTeamsTeamIdSchedulesDutyIdMutationKey() {
  return ['teams', '/teams/{teamId}/schedules/{dutyId}', 'DELETE'] as const
}

export function getDeleteTeamsTeamIdSchedulesDutyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.teams>['schedules']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.teams>['schedules']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamsTeamIdSchedulesDutyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).schedules(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamsTeamIdSchedulesDutyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['schedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.teams>['schedules']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.teams>['schedules']>['delete']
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
  const mutationDefaults = getDeleteTeamsTeamIdSchedulesDutyIdMutationOptions<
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

export function getTeamsTeamIdSchedulesScheduleIdQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['schedules']>[0],
) {
  return ['teams', '/teams/{teamId}/schedules/{scheduleId}', params, params2] as const
}

export function getTeamsTeamIdSchedulesScheduleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['schedules']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdSchedulesScheduleIdQueryKey>
  >({
    queryKey: getTeamsTeamIdSchedulesScheduleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .schedules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdSchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['schedules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdSchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdSchedulesScheduleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdSchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['schedules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdSchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>['schedules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdSchedulesScheduleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamIdSetupProgressQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}/setupProgress', params] as const
}

export function getTeamsTeamIdSetupProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['setupProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['setupProgress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['setupProgress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['setupProgress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdSetupProgressQueryKey>
  >({
    queryKey: getTeamsTeamIdSetupProgressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .setupProgress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdSetupProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['setupProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['setupProgress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['setupProgress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdSetupProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['setupProgress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdSetupProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdSetupProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['setupProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['setupProgress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['setupProgress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdSetupProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['setupProgress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdSetupProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersQueryKey() {
  return ['users', '/users'] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}', params] as const
}

export function getUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersUserIdChangePasswordMutationKey() {
  return ['users', '/users/{userId}/changePassword', 'PUT'] as const
}

export function getPutUsersUserIdChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['changePassword']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['changePassword']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['changePassword']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['changePassword']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).changePassword.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdChangePassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['changePassword']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['changePassword']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['changePassword']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['changePassword']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdChangePasswordMutationOptions<TError, TOnMutateResult>(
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

export function getPostUsersUserIdCheckPermissionsMutationKey() {
  return ['users', '/users/{userId}/checkPermissions', 'POST'] as const
}

export function getPostUsersUserIdCheckPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['checkPermissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['checkPermissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['checkPermissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['checkPermissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdCheckPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).checkPermissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdCheckPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['checkPermissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['checkPermissions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['checkPermissions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['checkPermissions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdCheckPermissionsMutationOptions<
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

export function getUsersUserIdDutyStatusQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/dutyStatus', params] as const
}

export function getUsersUserIdDutyStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['dutyStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['dutyStatus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['dutyStatus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['dutyStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdDutyStatusQueryKey>
  >({
    queryKey: getUsersUserIdDutyStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .dutyStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdDutyStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['dutyStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['dutyStatus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['dutyStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdDutyStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['dutyStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdDutyStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdDutyStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['dutyStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['dutyStatus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['dutyStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdDutyStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['dutyStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdDutyStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserIdImageQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['image']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/image', params, keyArgs] as const
}

export function getUsersUserIdImageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['image']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['image']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdImageQueryKey>
  >({
    queryKey: getUsersUserIdImageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .image.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdImage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['image']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdImageQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserIdImage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['image']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdImageQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersUserIdImageMutationKey() {
  return ['users', '/users/{userId}/image', 'POST'] as const
}

export function getPostUsersUserIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['image']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['image']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['image']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['image']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['image']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['image']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdImageMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersUserIdProfileMutationKey() {
  return ['users', '/users/{userId}/profile', 'PUT'] as const
}

export function getPutUsersUserIdProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['profile']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['profile']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['profile']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).profile.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdProfile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profile']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['profile']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['profile']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdProfileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdPunchInMutationKey() {
  return ['users', '/users/{userId}/punchIn', 'POST'] as const
}

export function getPostUsersUserIdPunchInMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['punchIn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['punchIn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['punchIn']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['punchIn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPunchInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).punchIn.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdPunchIn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['punchIn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['punchIn']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['punchIn']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['punchIn']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdPunchInMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdPunchInAsManagerMutationKey() {
  return ['users', '/users/{userId}/punchInAsManager', 'POST'] as const
}

export function getPostUsersUserIdPunchInAsManagerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['punchInAsManager']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['punchInAsManager']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['punchInAsManager']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['punchInAsManager']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPunchInAsManagerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).punchInAsManager.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdPunchInAsManager<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['punchInAsManager']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['punchInAsManager']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['punchInAsManager']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['punchInAsManager']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdPunchInAsManagerMutationOptions<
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

export function getPostUsersUserIdPunchOutMutationKey() {
  return ['users', '/users/{userId}/punchOut', 'POST'] as const
}

export function getPostUsersUserIdPunchOutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['punchOut']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['punchOut']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['punchOut']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['punchOut']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPunchOutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).punchOut.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdPunchOut<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['punchOut']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['punchOut']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['punchOut']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['punchOut']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdPunchOutMutationOptions<TError, TOnMutateResult>(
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

export function getUsersUserIdSetupProgressQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/setupProgress', params] as const
}

export function getUsersUserIdSetupProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['setupProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['setupProgress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['setupProgress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['setupProgress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdSetupProgressQueryKey>
  >({
    queryKey: getUsersUserIdSetupProgressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .setupProgress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdSetupProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['setupProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['setupProgress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['setupProgress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdSetupProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['setupProgress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdSetupProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdSetupProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['setupProgress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['setupProgress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['setupProgress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdSetupProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['setupProgress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdSetupProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options?: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksWebhookIdQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhookId}', params] as const
}

export function getWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdQueryKey>
  >({
    queryKey: getWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'PUT'] as const
}

export function getPutWebhooksWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostWebhooksWebhookIdDisableMutationKey() {
  return ['webhooks', '/webhooks/{webhookId}/disable', 'POST'] as const
}

export function getPostWebhooksWebhookIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksWebhookIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksWebhookIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['disable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['disable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksWebhookIdDisableMutationOptions<TError, TOnMutateResult>(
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

export function getPostWebhooksWebhookIdEnableMutationKey() {
  return ['webhooks', '/webhooks/{webhookId}/enable', 'POST'] as const
}

export function getPostWebhooksWebhookIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksWebhookIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksWebhookIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['enable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksWebhookIdEnableMutationOptions<TError, TOnMutateResult>(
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
