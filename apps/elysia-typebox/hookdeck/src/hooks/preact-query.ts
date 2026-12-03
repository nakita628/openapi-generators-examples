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

export function getAttemptsKey() {
  return ['attempts'] as const
}

export function getBookmarksKey() {
  return ['bookmarks'] as const
}

export function getBulkKey() {
  return ['bulk'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getDestinationsKey() {
  return ['destinations'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getIssueTriggersKey() {
  return ['issue-triggers'] as const
}

export function getIssuesKey() {
  return ['issues'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getRequestsKey() {
  return ['requests'] as const
}

export function getSourcesKey() {
  return ['sources'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTransformationsKey() {
  return ['transformations'] as const
}

export function getIssueTriggersQueryKey(
  options?: Parameters<(typeof client)['issue-triggers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issue-triggers', '/issue-triggers', keyArgs] as const
}

export function getIssueTriggersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['issue-triggers']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIssueTriggersQueryKey>
  >({
    queryKey: getIssueTriggersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-triggers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIssueTriggers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueTriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['issue-triggers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIssueTriggersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIssueTriggers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['issue-triggers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueTriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['issue-triggers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIssueTriggersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIssueTriggersMutationKey() {
  return ['issue-triggers', '/issue-triggers', 'PUT'] as const
}

export function getPutIssueTriggersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['issue-triggers']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['issue-triggers']['put']>[0]
      options?: Parameters<(typeof client)['issue-triggers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssueTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIssueTriggers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['issue-triggers']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['issue-triggers']['put']>[0]
          options?: Parameters<(typeof client)['issue-triggers']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssueTriggersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIssueTriggersMutationKey() {
  return ['issue-triggers', '/issue-triggers', 'POST'] as const
}

export function getPostIssueTriggersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['issue-triggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['issue-triggers']['post']>[0]
      options?: Parameters<(typeof client)['issue-triggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIssueTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIssueTriggers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['issue-triggers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['issue-triggers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['issue-triggers']['post']>[0]
          options?: Parameters<(typeof client)['issue-triggers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIssueTriggersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIssueTriggersIdQueryKey(
  params: Parameters<(typeof client)['issue-triggers']>[0],
) {
  return ['issue-triggers', '/issue-triggers/{id}', params] as const
}

export function getIssueTriggersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-triggers']>[0],
  options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIssueTriggersIdQueryKey>
  >({
    queryKey: getIssueTriggersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['issue-triggers'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIssueTriggersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-triggers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueTriggersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIssueTriggersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIssueTriggersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['issue-triggers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueTriggersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIssueTriggersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIssueTriggersIdMutationKey() {
  return ['issue-triggers', '/issue-triggers/{id}', 'PUT'] as const
}

export function getPutIssueTriggersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['issue-triggers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['issue-triggers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssueTriggersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIssueTriggersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['issue-triggers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['issue-triggers']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssueTriggersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIssueTriggersIdMutationKey() {
  return ['issue-triggers', '/issue-triggers/{id}', 'DELETE'] as const
}

export function getDeleteIssueTriggersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['issue-triggers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIssueTriggersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIssueTriggersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['issue-triggers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIssueTriggersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutIssueTriggersIdDisableMutationKey() {
  return ['issue-triggers', '/issue-triggers/{id}/disable', 'PUT'] as const
}

export function getPutIssueTriggersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['issue-triggers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssueTriggersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'](params).disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIssueTriggersIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['issue-triggers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['disable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssueTriggersIdDisableMutationOptions<TError, TOnMutateResult>(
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

export function getPutIssueTriggersIdEnableMutationKey() {
  return ['issue-triggers', '/issue-triggers/{id}/enable', 'PUT'] as const
}

export function getPutIssueTriggersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['issue-triggers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssueTriggersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['issue-triggers'](params).enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIssueTriggersIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['issue-triggers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['issue-triggers']>['enable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssueTriggersIdEnableMutationOptions<TError, TOnMutateResult>(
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

export function getAttemptsQueryKey(options?: Parameters<typeof client.attempts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attempts', '/attempts', keyArgs] as const
}

export function getAttemptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.attempts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attempts.get>>['error'], null>,
>(options?: Parameters<typeof client.attempts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.attempts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAttemptsQueryKey>
  >({
    queryKey: getAttemptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attempts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAttempts<
  TData = Extract<Awaited<ReturnType<typeof client.attempts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attempts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attempts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttemptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attempts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAttemptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAttempts<
  TData = Extract<Awaited<ReturnType<typeof client.attempts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attempts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attempts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttemptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attempts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAttemptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAttemptsIdQueryKey(params: Parameters<typeof client.attempts>[0]) {
  return ['attempts', '/attempts/{id}', params] as const
}

export function getAttemptsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.attempts>[0],
  options?: Parameters<ReturnType<typeof client.attempts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttemptsIdQueryKey>
  >({
    queryKey: getAttemptsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .attempts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAttemptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.attempts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttemptsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attempts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAttemptsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAttemptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.attempts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attempts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttemptsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attempts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAttemptsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBookmarksQueryKey(options?: Parameters<typeof client.bookmarks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks', keyArgs] as const
}

export function getBookmarksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.get>>['error'], null>,
>(options?: Parameters<typeof client.bookmarks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBookmarksQueryKey>
  >({
    queryKey: getBookmarksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bookmarks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBookmarks<
  TData = Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBookmarksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBookmarks<
  TData = Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBookmarksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBookmarksMutationKey() {
  return ['bookmarks', '/bookmarks', 'POST'] as const
}

export function getPostBookmarksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bookmarks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bookmarks.post>[0]
      options?: Parameters<typeof client.bookmarks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookmarksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookmarks<
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bookmarks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bookmarks.post>[0]
          options?: Parameters<typeof client.bookmarks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBookmarksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookmarksIdQueryKey(params: Parameters<typeof client.bookmarks>[0]) {
  return ['bookmarks', '/bookmarks/{id}', params] as const
}

export function getBookmarksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBookmarksIdQueryKey>
  >({
    queryKey: getBookmarksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bookmarks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBookmarksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBookmarksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBookmarksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBookmarksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBookmarksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBookmarksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBookmarksIdMutationKey() {
  return ['bookmarks', '/bookmarks/{id}', 'PUT'] as const
}

export function getPutBookmarksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bookmarks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookmarks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBookmarksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBookmarksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bookmarks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bookmarks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.bookmarks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBookmarksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBookmarksIdMutationKey() {
  return ['bookmarks', '/bookmarks/{id}', 'DELETE'] as const
}

export function getDeleteBookmarksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bookmarks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBookmarksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBookmarksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBookmarksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookmarksIdRawBodyQueryKey(params: Parameters<typeof client.bookmarks>[0]) {
  return ['bookmarks', '/bookmarks/{id}/raw_body', params] as const
}

export function getBookmarksIdRawBodyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: Parameters<ReturnType<typeof client.bookmarks>['raw_body']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBookmarksIdRawBodyQueryKey>
  >({
    queryKey: getBookmarksIdRawBodyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bookmarks(params)
        .raw_body.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBookmarksIdRawBody<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBookmarksIdRawBodyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['raw_body']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBookmarksIdRawBodyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBookmarksIdRawBody<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bookmarks>['raw_body']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBookmarksIdRawBodyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['raw_body']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBookmarksIdRawBodyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBookmarksIdTriggerMutationKey() {
  return ['bookmarks', '/bookmarks/{id}/trigger', 'POST'] as const
}

export function getPostBookmarksIdTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bookmarks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['trigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookmarks>['trigger']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['trigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookmarksIdTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(params).trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookmarksIdTrigger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bookmarks>['trigger']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bookmarks>['trigger']['post']>[0]
          options?: Parameters<ReturnType<typeof client.bookmarks>['trigger']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBookmarksIdTriggerMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDestinationsQueryKey(options?: Parameters<typeof client.destinations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['destinations', '/destinations', keyArgs] as const
}

export function getDestinationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(options?: Parameters<typeof client.destinations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDestinationsQueryKey>
  >({
    queryKey: getDestinationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.destinations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestinations<
  TData = Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.destinations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDestinationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDestinations<
  TData = Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.destinations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDestinationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDestinationsMutationKey() {
  return ['destinations', '/destinations', 'PUT'] as const
}

export function getPutDestinationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.destinations.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.destinations.put>[0]
      options?: Parameters<typeof client.destinations.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.destinations.put>[0]
          options?: Parameters<typeof client.destinations.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDestinationsMutationKey() {
  return ['destinations', '/destinations', 'POST'] as const
}

export function getPostDestinationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.destinations.post>[0]
      options?: Parameters<typeof client.destinations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.destinations.post>[0]
          options?: Parameters<typeof client.destinations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestinationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDestinationsIdQueryKey(params: Parameters<typeof client.destinations>[0]) {
  return ['destinations', '/destinations/{id}', params] as const
}

export function getDestinationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: Parameters<ReturnType<typeof client.destinations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestinationsIdQueryKey>
  >({
    queryKey: getDestinationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .destinations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestinationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDestinationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDestinationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDestinationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDestinationsIdMutationKey() {
  return ['destinations', '/destinations/{id}', 'PUT'] as const
}

export function getPutDestinationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.destinations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.destinations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.destinations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.destinations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDestinationsIdMutationKey() {
  return ['destinations', '/destinations/{id}', 'DELETE'] as const
}

export function getDeleteDestinationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.destinations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDestinationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDestinationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDestinationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutDestinationsIdDisableMutationKey() {
  return ['destinations', '/destinations/{id}/disable', 'PUT'] as const
}

export function getPutDestinationsIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.destinations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['disable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(params).disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinationsIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['disable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.destinations>['disable']['put']>[0]
          options?: Parameters<ReturnType<typeof client.destinations>['disable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsIdDisableMutationOptions<TError, TOnMutateResult>(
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

export function getPutDestinationsIdArchiveMutationKey() {
  return ['destinations', '/destinations/{id}/archive', 'PUT'] as const
}

export function getPutDestinationsIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.destinations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['archive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['archive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['archive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(params).archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinationsIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['archive']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.destinations>['archive']['put']>[0]
          options?: Parameters<ReturnType<typeof client.destinations>['archive']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsIdArchiveMutationOptions<TError, TOnMutateResult>(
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

export function getPutDestinationsIdEnableMutationKey() {
  return ['destinations', '/destinations/{id}/enable', 'PUT'] as const
}

export function getPutDestinationsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.destinations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['enable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['enable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['enable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(params).enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinationsIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['enable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.destinations>['enable']['put']>[0]
          options?: Parameters<ReturnType<typeof client.destinations>['enable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsIdEnableMutationOptions<TError, TOnMutateResult>(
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

export function getPutDestinationsIdUnarchiveMutationKey() {
  return ['destinations', '/destinations/{id}/unarchive', 'PUT'] as const
}

export function getPutDestinationsIdUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.destinations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDestinationsIdUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(params).unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDestinationsIdUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['unarchive']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.destinations>['unarchive']['put']>[0]
          options?: Parameters<ReturnType<typeof client.destinations>['unarchive']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDestinationsIdUnarchiveMutationOptions<TError, TOnMutateResult>(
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

export function getBulkEventsRetryQueryKey(
  options?: Parameters<typeof client.bulk.events.retry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/events/retry', keyArgs] as const
}

export function getBulkEventsRetryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.events.retry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.get>>['error'], null>,
>(options?: Parameters<typeof client.bulk.events.retry.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.events.retry.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBulkEventsRetryQueryKey>
  >({
    queryKey: getBulkEventsRetryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bulk.events.retry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBulkEventsRetry<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.events.retry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bulk.events.retry.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBulkEventsRetryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.events.retry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBulkEventsRetryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBulkEventsRetry<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.events.retry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bulk.events.retry.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBulkEventsRetryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.events.retry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBulkEventsRetryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBulkEventsRetryMutationKey() {
  return ['bulk', '/bulk/events/retry', 'POST'] as const
}

export function getPostBulkEventsRetryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.events.retry.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bulk.events.retry.post>[0]
      options?: Parameters<typeof client.bulk.events.retry.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkEventsRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.events.retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkEventsRetry<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bulk.events.retry.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bulk.events.retry.post>[0]
          options?: Parameters<typeof client.bulk.events.retry.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkEventsRetryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBulkEventsRetryPlanQueryKey(
  options?: Parameters<typeof client.bulk.events.retry.plan.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/events/retry/plan', keyArgs] as const
}

export function getBulkEventsRetryPlanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>['error'], null>,
>(options?: Parameters<typeof client.bulk.events.retry.plan.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBulkEventsRetryPlanQueryKey>
  >({
    queryKey: getBulkEventsRetryPlanQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bulk.events.retry.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBulkEventsRetryPlan<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkEventsRetryPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.events.retry.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBulkEventsRetryPlanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBulkEventsRetryPlan<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bulk.events.retry.plan.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkEventsRetryPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.events.retry.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBulkEventsRetryPlanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBulkEventsRetryIdQueryKey(
  params: Parameters<typeof client.bulk.events.retry>[0],
) {
  return ['bulk', '/bulk/events/retry/{id}', params] as const
}

export function getBulkEventsRetryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk.events.retry>[0],
  options?: Parameters<ReturnType<typeof client.bulk.events.retry>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBulkEventsRetryIdQueryKey>
  >({
    queryKey: getBulkEventsRetryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bulk.events
        .retry(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBulkEventsRetryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk.events.retry>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkEventsRetryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bulk.events.retry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBulkEventsRetryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBulkEventsRetryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk.events.retry>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkEventsRetryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bulk.events.retry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBulkEventsRetryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBulkEventsRetryIdCancelMutationKey() {
  return ['bulk', '/bulk/events/retry/{id}/cancel', 'POST'] as const
}

export function getPostBulkEventsRetryIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bulk.events.retry>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkEventsRetryIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.events.retry(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkEventsRetryIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bulk.events.retry>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.bulk.events.retry>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkEventsRetryIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsIdQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{id}', params] as const
}

export function getEventsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsIdQueryKey>
  >({
    queryKey: getEventsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsIdRawBodyQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{id}/raw_body', params] as const
}

export function getEventsIdRawBodyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['raw_body']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsIdRawBodyQueryKey>
  >({
    queryKey: getEventsIdRawBodyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .raw_body.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsIdRawBody<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdRawBodyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['raw_body']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsIdRawBodyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsIdRawBody<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['raw_body']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdRawBodyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['raw_body']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsIdRawBodyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEventsIdRetryMutationKey() {
  return ['events', '/events/{id}/retry', 'POST'] as const
}

export function getPostEventsIdRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.events>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['retry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.events>['retry']['post']>[0]
          options?: Parameters<ReturnType<typeof client.events>['retry']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsIdRetryMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutEventsIdMuteMutationKey() {
  return ['events', '/events/{id}/mute', 'PUT'] as const
}

export function getPutEventsIdMuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['mute']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['mute']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events>['mute']['put']>[0]
      options?: Parameters<ReturnType<typeof client.events>['mute']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEventsIdMuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params).mute.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEventsIdMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['mute']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['mute']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.events>['mute']['put']>[0]
          options?: Parameters<ReturnType<typeof client.events>['mute']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEventsIdMuteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBulkIgnoredEventsRetryQueryKey(
  options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/ignored-events/retry', keyArgs] as const
}

export function getBulkIgnoredEventsRetryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBulkIgnoredEventsRetryQueryKey>
  >({
    queryKey: getBulkIgnoredEventsRetryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bulk['ignored-events'].retry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBulkIgnoredEventsRetry<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkIgnoredEventsRetryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBulkIgnoredEventsRetryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBulkIgnoredEventsRetry<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkIgnoredEventsRetryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBulkIgnoredEventsRetryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBulkIgnoredEventsRetryMutationKey() {
  return ['bulk', '/bulk/ignored-events/retry', 'POST'] as const
}

export function getPostBulkIgnoredEventsRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.bulk)['ignored-events']['retry']['post']>[0]
      options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkIgnoredEventsRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk['ignored-events'].retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkIgnoredEventsRetry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.bulk)['ignored-events']['retry']['post']>[0]
          options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkIgnoredEventsRetryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBulkIgnoredEventsRetryPlanQueryKey(
  options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/ignored-events/retry/plan', keyArgs] as const
}

export function getBulkIgnoredEventsRetryPlanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBulkIgnoredEventsRetryPlanQueryKey>
  >({
    queryKey: getBulkIgnoredEventsRetryPlanQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bulk['ignored-events'].retry.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBulkIgnoredEventsRetryPlan<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkIgnoredEventsRetryPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBulkIgnoredEventsRetryPlanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBulkIgnoredEventsRetryPlan<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkIgnoredEventsRetryPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.bulk)['ignored-events']['retry']['plan']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBulkIgnoredEventsRetryPlanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBulkIgnoredEventsRetryIdQueryKey(
  params: Parameters<(typeof client.bulk)['ignored-events']['retry']>[0],
) {
  return ['bulk', '/bulk/ignored-events/retry/{id}', params] as const
}

export function getBulkIgnoredEventsRetryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.bulk)['ignored-events']['retry']>[0],
  options?: Parameters<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBulkIgnoredEventsRetryIdQueryKey>
  >({
    queryKey: getBulkIgnoredEventsRetryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bulk['ignored-events']
        .retry(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBulkIgnoredEventsRetryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.bulk)['ignored-events']['retry']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkIgnoredEventsRetryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBulkIgnoredEventsRetryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBulkIgnoredEventsRetryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.bulk)['ignored-events']['retry']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkIgnoredEventsRetryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBulkIgnoredEventsRetryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBulkIgnoredEventsRetryIdCancelMutationKey() {
  return ['bulk', '/bulk/ignored-events/retry/{id}/cancel', 'POST'] as const
}

export function getPostBulkIgnoredEventsRetryIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.bulk)['ignored-events']['retry']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkIgnoredEventsRetryIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk['ignored-events']
        .retry(params)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkIgnoredEventsRetryIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.bulk)['ignored-events']['retry']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.bulk)['ignored-events']['retry']>['cancel']['post']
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
  const mutationDefaults = getPostBulkIgnoredEventsRetryIdCancelMutationOptions<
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

export function getIntegrationsQueryKey(options?: Parameters<typeof client.integrations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations', keyArgs] as const
}

export function getIntegrationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsQueryKey>
  >({
    queryKey: getIntegrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIntegrationsMutationKey() {
  return ['integrations', '/integrations', 'POST'] as const
}

export function getPostIntegrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.post>[0]
      options?: Parameters<typeof client.integrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.integrations.post>[0]
          options?: Parameters<typeof client.integrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntegrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIntegrationsIdQueryKey(params: Parameters<typeof client.integrations>[0]) {
  return ['integrations', '/integrations/{id}', params] as const
}

export function getIntegrationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsIdQueryKey>
  >({
    queryKey: getIntegrationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIntegrationsIdMutationKey() {
  return ['integrations', '/integrations/{id}', 'PUT'] as const
}

export function getPutIntegrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.integrations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIntegrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.integrations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.integrations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIntegrationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIntegrationsIdMutationKey() {
  return ['integrations', '/integrations/{id}', 'DELETE'] as const
}

export function getDeleteIntegrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIntegrationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutIntegrationsIdAttachSourceIdMutationKey() {
  return ['integrations', '/integrations/{id}/attach/{source_id}', 'PUT'] as const
}

export function getPutIntegrationsIdAttachSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['attach']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIntegrationsIdAttachSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(params).attach(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIntegrationsIdAttachSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['attach']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.integrations>['attach']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.integrations>['attach']>['put']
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
  const mutationDefaults = getPutIntegrationsIdAttachSourceIdMutationOptions<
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

export function getPutIntegrationsIdDetachSourceIdMutationKey() {
  return ['integrations', '/integrations/{id}/detach/{source_id}', 'PUT'] as const
}

export function getPutIntegrationsIdDetachSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['detach']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIntegrationsIdDetachSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(params).detach(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIntegrationsIdDetachSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['detach']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.integrations>['detach']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.integrations>['detach']>['put']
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
  const mutationDefaults = getPutIntegrationsIdDetachSourceIdMutationOptions<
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

export function getIssuesQueryKey(options?: Parameters<typeof client.issues.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issues', '/issues', keyArgs] as const
}

export function getIssuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.issues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issues.get>>['error'], null>,
>(options?: Parameters<typeof client.issues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.issues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIssuesQueryKey>
  >({
    queryKey: getIssuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.issues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIssues<
  TData = Extract<Awaited<ReturnType<typeof client.issues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.issues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIssuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIssuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIssues<
  TData = Extract<Awaited<ReturnType<typeof client.issues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.issues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIssuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIssuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIssuesCountQueryKey(options?: Parameters<typeof client.issues.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issues', '/issues/count', keyArgs] as const
}

export function getIssuesCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.issues.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issues.count.get>>['error'], null>,
>(options?: Parameters<typeof client.issues.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.issues.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIssuesCountQueryKey>
  >({
    queryKey: getIssuesCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.issues.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIssuesCount<
  TData = Extract<Awaited<ReturnType<typeof client.issues.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issues.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.issues.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIssuesCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issues.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIssuesCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIssuesCount<
  TData = Extract<Awaited<ReturnType<typeof client.issues.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issues.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.issues.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIssuesCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issues.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIssuesCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIssuesIdQueryKey(params: Parameters<typeof client.issues>[0]) {
  return ['issues', '/issues/{id}', params] as const
}

export function getIssuesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.issues>[0],
  options?: Parameters<ReturnType<typeof client.issues>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIssuesIdQueryKey>
  >({
    queryKey: getIssuesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .issues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIssuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.issues>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.issues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIssuesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIssuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.issues>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issues>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.issues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIssuesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIssuesIdMutationKey() {
  return ['issues', '/issues/{id}', 'PUT'] as const
}

export function getPutIssuesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.issues>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.issues>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.issues>['put']>[0]
      options?: Parameters<ReturnType<typeof client.issues>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issues(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIssuesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.issues>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issues>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.issues>['put']>[0]
          options?: Parameters<ReturnType<typeof client.issues>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssuesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIssuesIdMutationKey() {
  return ['issues', '/issues/{id}', 'DELETE'] as const
}

export function getDeleteIssuesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.issues>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.issues>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.issues>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.issues>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIssuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issues(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIssuesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issues>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.issues>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issues>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.issues>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.issues>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIssuesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRequestsQueryKey(options?: Parameters<typeof client.requests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requests', '/requests', keyArgs] as const
}

export function getRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requests.get>>['error'], null>,
>(options?: Parameters<typeof client.requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRequestsQueryKey>
  >({
    queryKey: getRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRequests<
  TData = Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRequests<
  TData = Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRequestsIdQueryKey(params: Parameters<typeof client.requests>[0]) {
  return ['requests', '/requests/{id}', params] as const
}

export function getRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.requests>[0],
  options?: Parameters<ReturnType<typeof client.requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRequestsIdQueryKey>
  >({
    queryKey: getRequestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRequestsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRequestsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRequestsIdRawBodyQueryKey(params: Parameters<typeof client.requests>[0]) {
  return ['requests', '/requests/{id}/raw_body', params] as const
}

export function getRequestsIdRawBodyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requests>[0],
  options?: Parameters<ReturnType<typeof client.requests>['raw_body']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRequestsIdRawBodyQueryKey>
  >({
    queryKey: getRequestsIdRawBodyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .requests(params)
        .raw_body.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRequestsIdRawBody<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestsIdRawBodyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['raw_body']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRequestsIdRawBodyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRequestsIdRawBody<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.requests>['raw_body']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestsIdRawBodyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['raw_body']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRequestsIdRawBodyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRequestsIdRetryMutationKey() {
  return ['requests', '/requests/{id}/retry', 'POST'] as const
}

export function getPostRequestsIdRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.requests>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.requests>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.requests>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestsIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.requests(params).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRequestsIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.requests>['retry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.requests>['retry']['post']>[0]
          options?: Parameters<ReturnType<typeof client.requests>['retry']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRequestsIdRetryMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRequestsIdEventsQueryKey(
  params: Parameters<typeof client.requests>[0],
  options?: Parameters<ReturnType<typeof client.requests>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requests', '/requests/{id}/events', params, keyArgs] as const
}

export function getRequestsIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requests>[0],
  options?: Parameters<ReturnType<typeof client.requests>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRequestsIdEventsQueryKey>
  >({
    queryKey: getRequestsIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .requests(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRequestsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRequestsIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRequestsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.requests>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRequestsIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRequestsIdIgnoredEventsQueryKey(
  params: Parameters<typeof client.requests>[0],
  options?: Parameters<ReturnType<typeof client.requests>['ignored_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requests', '/requests/{id}/ignored_events', params, keyArgs] as const
}

export function getRequestsIdIgnoredEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requests>[0],
  options?: Parameters<ReturnType<typeof client.requests>['ignored_events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRequestsIdIgnoredEventsQueryKey>
  >({
    queryKey: getRequestsIdIgnoredEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .requests(params)
        .ignored_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRequestsIdIgnoredEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestsIdIgnoredEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['ignored_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRequestsIdIgnoredEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRequestsIdIgnoredEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.requests>['ignored_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestsIdIgnoredEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests>['ignored_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRequestsIdIgnoredEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBulkRequestsRetryQueryKey(
  options?: Parameters<typeof client.bulk.requests.retry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/requests/retry', keyArgs] as const
}

export function getBulkRequestsRetryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.requests.retry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.get>>['error'], null>,
>(options?: Parameters<typeof client.bulk.requests.retry.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.requests.retry.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBulkRequestsRetryQueryKey>
  >({
    queryKey: getBulkRequestsRetryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bulk.requests.retry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBulkRequestsRetry<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.requests.retry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bulk.requests.retry.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkRequestsRetryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.requests.retry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBulkRequestsRetryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBulkRequestsRetry<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.requests.retry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bulk.requests.retry.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkRequestsRetryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.requests.retry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBulkRequestsRetryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBulkRequestsRetryMutationKey() {
  return ['bulk', '/bulk/requests/retry', 'POST'] as const
}

export function getPostBulkRequestsRetryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bulk.requests.retry.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bulk.requests.retry.post>[0]
      options?: Parameters<typeof client.bulk.requests.retry.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkRequestsRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.requests.retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkRequestsRetry<
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.bulk.requests.retry.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.bulk.requests.retry.post>[0]
          options?: Parameters<typeof client.bulk.requests.retry.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkRequestsRetryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBulkRequestsRetryPlanQueryKey(
  options?: Parameters<typeof client.bulk.requests.retry.plan.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk', '/bulk/requests/retry/plan', keyArgs] as const
}

export function getBulkRequestsRetryPlanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>['error'], null>,
>(options?: Parameters<typeof client.bulk.requests.retry.plan.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBulkRequestsRetryPlanQueryKey>
  >({
    queryKey: getBulkRequestsRetryPlanQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bulk.requests.retry.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBulkRequestsRetryPlan<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkRequestsRetryPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.requests.retry.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBulkRequestsRetryPlanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBulkRequestsRetryPlan<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bulk.requests.retry.plan.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkRequestsRetryPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk.requests.retry.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBulkRequestsRetryPlanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBulkRequestsRetryIdQueryKey(
  params: Parameters<typeof client.bulk.requests.retry>[0],
) {
  return ['bulk', '/bulk/requests/retry/{id}', params] as const
}

export function getBulkRequestsRetryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk.requests.retry>[0],
  options?: Parameters<ReturnType<typeof client.bulk.requests.retry>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBulkRequestsRetryIdQueryKey>
  >({
    queryKey: getBulkRequestsRetryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bulk.requests
        .retry(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBulkRequestsRetryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk.requests.retry>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkRequestsRetryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bulk.requests.retry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBulkRequestsRetryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBulkRequestsRetryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk.requests.retry>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkRequestsRetryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bulk.requests.retry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBulkRequestsRetryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBulkRequestsRetryIdCancelMutationKey() {
  return ['bulk', '/bulk/requests/retry/{id}/cancel', 'POST'] as const
}

export function getPostBulkRequestsRetryIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bulk.requests.retry>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkRequestsRetryIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk.requests.retry(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkRequestsRetryIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bulk.requests.retry>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.bulk.requests.retry>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkRequestsRetryIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getSourcesQueryKey(options?: Parameters<typeof client.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources', keyArgs] as const
}

export function getSourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(options?: Parameters<typeof client.sources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesQueryKey>
  >({
    queryKey: getSourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSources<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSources<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSourcesMutationKey() {
  return ['sources', '/sources', 'PUT'] as const
}

export function getPutSourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sources.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sources.put>[0]
      options?: Parameters<typeof client.sources.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSources<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sources.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sources.put>[0]
          options?: Parameters<typeof client.sources.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSourcesMutationKey() {
  return ['sources', '/sources', 'POST'] as const
}

export function getPostSourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sources.post>[0]
      options?: Parameters<typeof client.sources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSources<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sources.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sources.post>[0]
          options?: Parameters<typeof client.sources.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSourcesIdQueryKey(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}', params, keyArgs] as const
}

export function getSourcesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesIdQueryKey>
  >({
    queryKey: getSourcesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSourcesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSourcesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSourcesIdMutationKey() {
  return ['sources', '/sources/{id}', 'PUT'] as const
}

export function getPutSourcesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sources>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sources>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sources>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourcesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sources>['put']>[0]
          options?: Parameters<ReturnType<typeof client.sources>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSourcesIdMutationKey() {
  return ['sources', '/sources/{id}', 'DELETE'] as const
}

export function getDeleteSourcesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSourcesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sources>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sources>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSourcesIdDisableMutationKey() {
  return ['sources', '/sources/{id}/disable', 'PUT'] as const
}

export function getPutSourcesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['disable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(params).disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourcesIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['disable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sources>['disable']['put']>[0]
          options?: Parameters<ReturnType<typeof client.sources>['disable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesIdDisableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSourcesIdArchiveMutationKey() {
  return ['sources', '/sources/{id}/archive', 'PUT'] as const
}

export function getPutSourcesIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['archive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['archive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['archive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(params).archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourcesIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['archive']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sources>['archive']['put']>[0]
          options?: Parameters<ReturnType<typeof client.sources>['archive']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesIdArchiveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSourcesIdEnableMutationKey() {
  return ['sources', '/sources/{id}/enable', 'PUT'] as const
}

export function getPutSourcesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['enable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['enable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['enable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(params).enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourcesIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['enable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sources>['enable']['put']>[0]
          options?: Parameters<ReturnType<typeof client.sources>['enable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesIdEnableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSourcesIdUnarchiveMutationKey() {
  return ['sources', '/sources/{id}/unarchive', 'PUT'] as const
}

export function getPutSourcesIdUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourcesIdUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(params).unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourcesIdUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['unarchive']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sources>['unarchive']['put']>[0]
          options?: Parameters<ReturnType<typeof client.sources>['unarchive']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourcesIdUnarchiveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutNotificationsWebhooksMutationKey() {
  return ['notifications', '/notifications/webhooks', 'PUT'] as const
}

export function getPutNotificationsWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.webhooks.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.webhooks.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.webhooks.put>[0]
      options?: Parameters<typeof client.notifications.webhooks.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.webhooks.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.webhooks.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.webhooks.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.notifications.webhooks.put>[0]
          options?: Parameters<typeof client.notifications.webhooks.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNotificationsWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamsCurrentCustomDomainsQueryKey() {
  return ['teams', '/teams/current/custom_domains'] as const
}

export function getTeamsCurrentCustomDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.teams.current.custom_domains.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsCurrentCustomDomainsQueryKey>
  >({
    queryKey: getTeamsCurrentCustomDomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teams.current.custom_domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsCurrentCustomDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsCurrentCustomDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.current.custom_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsCurrentCustomDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsCurrentCustomDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.teams.current.custom_domains.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsCurrentCustomDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.current.custom_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsCurrentCustomDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTeamsCurrentCustomDomainsMutationKey() {
  return ['teams', '/teams/current/custom_domains', 'POST'] as const
}

export function getPostTeamsCurrentCustomDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.teams.current.custom_domains.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.teams.current.custom_domains.post>[0]
      options?: Parameters<typeof client.teams.current.custom_domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsCurrentCustomDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams.current.custom_domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsCurrentCustomDomains<
  TError = Exclude<
    Awaited<ReturnType<typeof client.teams.current.custom_domains.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.teams.current.custom_domains.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.teams.current.custom_domains.post>[0]
          options?: Parameters<typeof client.teams.current.custom_domains.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsCurrentCustomDomainsMutationOptions<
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

export function getDeleteTeamsCurrentCustomDomainsDomainIdMutationKey() {
  return ['teams', '/teams/current/custom_domains/{domain_id}', 'DELETE'] as const
}

export function getDeleteTeamsCurrentCustomDomainsDomainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams.current.custom_domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams.current.custom_domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams.current.custom_domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.teams.current.custom_domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.teams.current.custom_domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamsCurrentCustomDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams.current
        .custom_domains(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamsCurrentCustomDomainsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams.current.custom_domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams.current.custom_domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams.current.custom_domains>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.teams.current.custom_domains>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.teams.current.custom_domains>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTeamsCurrentCustomDomainsDomainIdMutationOptions<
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

export function getTransformationsQueryKey(
  options?: Parameters<typeof client.transformations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transformations', '/transformations', keyArgs] as const
}

export function getTransformationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transformations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.get>>['error'], null>,
>(options?: Parameters<typeof client.transformations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transformations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransformationsQueryKey>
  >({
    queryKey: getTransformationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transformations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTransformations<
  TData = Extract<Awaited<ReturnType<typeof client.transformations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transformations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransformationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transformations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransformationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransformations<
  TData = Extract<Awaited<ReturnType<typeof client.transformations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transformations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransformationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transformations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransformationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTransformationsMutationKey() {
  return ['transformations', '/transformations', 'PUT'] as const
}

export function getPutTransformationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transformations.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transformations.put>[0]
      options?: Parameters<typeof client.transformations.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransformationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transformations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTransformations<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.transformations.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.transformations.put>[0]
          options?: Parameters<typeof client.transformations.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTransformationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTransformationsMutationKey() {
  return ['transformations', '/transformations', 'POST'] as const
}

export function getPostTransformationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transformations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transformations.post>[0]
      options?: Parameters<typeof client.transformations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransformationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transformations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransformations<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.transformations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.transformations.post>[0]
          options?: Parameters<typeof client.transformations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransformationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransformationsIdQueryKey(params: Parameters<typeof client.transformations>[0]) {
  return ['transformations', '/transformations/{id}', params] as const
}

export function getTransformationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transformations>[0],
  options?: Parameters<ReturnType<typeof client.transformations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransformationsIdQueryKey>
  >({
    queryKey: getTransformationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transformations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTransformationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transformations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransformationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transformations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransformationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransformationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transformations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transformations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransformationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transformations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransformationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTransformationsIdMutationKey() {
  return ['transformations', '/transformations/{id}', 'PUT'] as const
}

export function getPutTransformationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transformations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transformations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transformations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.transformations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransformationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transformations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTransformationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transformations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transformations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.transformations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.transformations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTransformationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTransformationsIdMutationKey() {
  return ['transformations', '/transformations/{id}', 'DELETE'] as const
}

export function getDeleteTransformationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transformations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transformations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transformations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transformations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransformationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transformations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransformationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transformations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transformations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.transformations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.transformations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTransformationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutTransformationsRunMutationKey() {
  return ['transformations', '/transformations/run', 'PUT'] as const
}

export function getPutTransformationsRunMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.run.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transformations.run.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transformations.run.put>[0]
      options?: Parameters<typeof client.transformations.run.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransformationsRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transformations.run.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTransformationsRun<
  TError = Exclude<Awaited<ReturnType<typeof client.transformations.run.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.transformations.run.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.transformations.run.put>[0]
          options?: Parameters<typeof client.transformations.run.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTransformationsRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransformationsIdExecutionsQueryKey(
  params: Parameters<typeof client.transformations>[0],
  options?: Parameters<ReturnType<typeof client.transformations>['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transformations', '/transformations/{id}/executions', params, keyArgs] as const
}

export function getTransformationsIdExecutionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transformations>[0],
  options?: Parameters<ReturnType<typeof client.transformations>['executions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransformationsIdExecutionsQueryKey>
  >({
    queryKey: getTransformationsIdExecutionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transformations(params)
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTransformationsIdExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transformations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransformationsIdExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transformations>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransformationsIdExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransformationsIdExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transformations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transformations>['executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransformationsIdExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transformations>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransformationsIdExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTransformationsIdExecutionsExecutionIdQueryKey(
  params: Parameters<typeof client.transformations>[0],
  params2: Parameters<ReturnType<typeof client.transformations>['executions']>[0],
) {
  return [
    'transformations',
    '/transformations/{id}/executions/{execution_id}',
    params,
    params2,
  ] as const
}

export function getTransformationsIdExecutionsExecutionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transformations>[0],
  params2: Parameters<ReturnType<typeof client.transformations>['executions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.transformations>['executions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransformationsIdExecutionsExecutionIdQueryKey>
  >({
    queryKey: getTransformationsIdExecutionsExecutionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transformations(params)
        .executions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTransformationsIdExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transformations>[0],
  params2: Parameters<ReturnType<typeof client.transformations>['executions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransformationsIdExecutionsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.transformations>['executions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransformationsIdExecutionsExecutionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransformationsIdExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transformations>[0],
  params2: Parameters<ReturnType<typeof client.transformations>['executions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.transformations>['executions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransformationsIdExecutionsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.transformations>['executions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransformationsIdExecutionsExecutionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionsQueryKey(options?: Parameters<typeof client.connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections', keyArgs] as const
}

export function getConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: Parameters<typeof client.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsQueryKey>
  >({
    queryKey: getConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutConnectionsMutationKey() {
  return ['connections', '/connections', 'PUT'] as const
}

export function getPutConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.put>[0]
      options?: Parameters<typeof client.connections.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connections.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connections.put>[0]
          options?: Parameters<typeof client.connections.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConnectionsMutationKey() {
  return ['connections', '/connections', 'POST'] as const
}

export function getPostConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.post>[0]
      options?: Parameters<typeof client.connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connections.post>[0]
          options?: Parameters<typeof client.connections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionsCountQueryKey(
  options?: Parameters<typeof client.connections.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections/count', keyArgs] as const
}

export function getConnectionsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.connections.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.count.get>>['error'], null>,
>(options?: Parameters<typeof client.connections.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connections.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsCountQueryKey>
  >({
    queryKey: getConnectionsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connections.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.connections.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectionsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnectionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.connections.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectionsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConnectionsIdQueryKey(params: Parameters<typeof client.connections>[0]) {
  return ['connections', '/connections/{id}', params] as const
}

export function getConnectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsIdQueryKey>
  >({
    queryKey: getConnectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutConnectionsIdMutationKey() {
  return ['connections', '/connections/{id}', 'PUT'] as const
}

export function getPutConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connections>['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connections>['put']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteConnectionsIdMutationKey() {
  return ['connections', '/connections/{id}', 'DELETE'] as const
}

export function getDeleteConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConnectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConnectionsIdDisableMutationKey() {
  return ['connections', '/connections/{id}/disable', 'PUT'] as const
}

export function getPutConnectionsIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['disable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['disable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['disable']['put']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['disable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdDisableMutationOptions<TError, TOnMutateResult>(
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

export function getPutConnectionsIdArchiveMutationKey() {
  return ['connections', '/connections/{id}/archive', 'PUT'] as const
}

export function getPutConnectionsIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['archive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['archive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['archive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['archive']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['archive']['put']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['archive']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdArchiveMutationOptions<TError, TOnMutateResult>(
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

export function getPutConnectionsIdEnableMutationKey() {
  return ['connections', '/connections/{id}/enable', 'PUT'] as const
}

export function getPutConnectionsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['enable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['enable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['enable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['enable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['enable']['put']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['enable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdEnableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConnectionsIdUnarchiveMutationKey() {
  return ['connections', '/connections/{id}/unarchive', 'PUT'] as const
}

export function getPutConnectionsIdUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['unarchive']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['unarchive']['put']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['unarchive']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdUnarchiveMutationOptions<TError, TOnMutateResult>(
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

export function getPutConnectionsIdPauseMutationKey() {
  return ['connections', '/connections/{id}/pause', 'PUT'] as const
}

export function getPutConnectionsIdPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['pause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['pause']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['pause']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['pause']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).pause.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['pause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['pause']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['pause']['put']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['pause']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdPauseMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConnectionsIdUnpauseMutationKey() {
  return ['connections', '/connections/{id}/unpause', 'PUT'] as const
}

export function getPutConnectionsIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['unpause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['unpause']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['unpause']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['unpause']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).unpause.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdUnpause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['unpause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['unpause']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['unpause']['put']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['unpause']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsIdUnpauseMutationOptions<TError, TOnMutateResult>(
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
