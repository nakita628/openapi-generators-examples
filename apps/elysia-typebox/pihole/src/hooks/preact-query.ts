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

export function getActionKey() {
  return ['action'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getClientsKey() {
  return ['clients'] as const
}

export function getClientsBatchDeleteKey() {
  return ['clients:batchDelete'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getDhcpKey() {
  return ['dhcp'] as const
}

export function getDnsKey() {
  return ['dns'] as const
}

export function getDocsKey() {
  return ['docs'] as const
}

export function getDomainsKey() {
  return ['domains'] as const
}

export function getDomainsBatchDeleteKey() {
  return ['domains:batchDelete'] as const
}

export function getEndpointsKey() {
  return ['endpoints'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getGroupsBatchDeleteKey() {
  return ['groups:batchDelete'] as const
}

export function getHistoryKey() {
  return ['history'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getListsKey() {
  return ['lists'] as const
}

export function getListsBatchDeleteKey() {
  return ['lists:batchDelete'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getNetworkKey() {
  return ['network'] as const
}

export function getPaddKey() {
  return ['padd'] as const
}

export function getQueriesKey() {
  return ['queries'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getTeleporterKey() {
  return ['teleporter'] as const
}

export function getAuthQueryKey() {
  return ['auth', '/auth'] as const
}

export function getAuthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthQueryKey>
  >({
    queryKey: getAuthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthMutationKey() {
  return ['auth', '/auth', 'POST'] as const
}

export function getPostAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.post>[0]
      options?: Parameters<typeof client.auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.post>[0]
          options?: Parameters<typeof client.auth.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthMutationKey() {
  return ['auth', '/auth', 'DELETE'] as const
}

export function getDeleteAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.delete>[0]
      options?: Parameters<typeof client.auth.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.delete>[0]
          options?: Parameters<typeof client.auth.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthSessionIdMutationKey() {
  return ['auth', '/auth/session/{id}', 'DELETE'] as const
}

export function getDeleteAuthSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.session>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.session>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.session>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.session>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.session>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.session>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.session>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.session>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.session>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.auth.session>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthSessionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthSessionsQueryKey() {
  return ['auth', '/auth/sessions'] as const
}

export function getAuthSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.sessions.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthSessionsQueryKey>
  >({
    queryKey: getAuthSessionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthSessions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthSessions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuthTotpQueryKey() {
  return ['auth', '/auth/totp'] as const
}

export function getAuthTotpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.totp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.totp.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.totp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.totp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthTotpQueryKey>
  >({
    queryKey: getAuthTotpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.totp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthTotp<
  TData = Extract<Awaited<ReturnType<typeof client.auth.totp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.totp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.totp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthTotpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.totp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthTotpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthTotp<
  TData = Extract<Awaited<ReturnType<typeof client.auth.totp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.totp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.totp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthTotpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.totp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthTotpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuthAppQueryKey() {
  return ['auth', '/auth/app'] as const
}

export function getAuthAppQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.app.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.app.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.app.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthAppQueryKey>
  >({
    queryKey: getAuthAppQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.app.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthApp<
  TData = Extract<Awaited<ReturnType<typeof client.auth.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.app.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthAppQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthApp<
  TData = Extract<Awaited<ReturnType<typeof client.auth.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.app.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthAppQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsSummaryQueryKey() {
  return ['stats', '/stats/summary'] as const
}

export function getStatsSummaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsSummaryQueryKey>
  >({
    queryKey: getStatsSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsSummary<
  TData = Extract<Awaited<ReturnType<typeof client.stats.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsSummary<
  TData = Extract<Awaited<ReturnType<typeof client.stats.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsDatabaseSummaryQueryKey() {
  return ['stats', '/stats/database/summary'] as const
}

export function getStatsDatabaseSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.database.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.database.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.database.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDatabaseSummaryQueryKey>
  >({
    queryKey: getStatsDatabaseSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.database.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDatabaseSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.database.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.database.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDatabaseSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsDatabaseSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsDatabaseSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.database.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.database.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDatabaseSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsDatabaseSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsUpstreamsQueryKey() {
  return ['stats', '/stats/upstreams'] as const
}

export function getStatsUpstreamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.upstreams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.upstreams.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.upstreams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.upstreams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsUpstreamsQueryKey>
  >({
    queryKey: getStatsUpstreamsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.upstreams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsUpstreams<
  TData = Extract<Awaited<ReturnType<typeof client.stats.upstreams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.upstreams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.upstreams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsUpstreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.upstreams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsUpstreamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsUpstreams<
  TData = Extract<Awaited<ReturnType<typeof client.stats.upstreams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.upstreams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.upstreams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsUpstreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.upstreams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsUpstreamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsDatabaseUpstreamsQueryKey() {
  return ['stats', '/stats/database/upstreams'] as const
}

export function getStatsDatabaseUpstreamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.upstreams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.database.upstreams.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.database.upstreams.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.stats.database.upstreams.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDatabaseUpstreamsQueryKey>
  >({
    queryKey: getStatsDatabaseUpstreamsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.database.upstreams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDatabaseUpstreams<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.upstreams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.database.upstreams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.database.upstreams.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDatabaseUpstreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.upstreams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsDatabaseUpstreamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsDatabaseUpstreams<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.upstreams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.database.upstreams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.database.upstreams.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDatabaseUpstreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.upstreams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsDatabaseUpstreamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsTopDomainsQueryKey(
  options?: Parameters<typeof client.stats.top_domains.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/top_domains', keyArgs] as const
}

export function getStatsTopDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.top_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top_domains.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.top_domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.top_domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsTopDomainsQueryKey>
  >({
    queryKey: getStatsTopDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.top_domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsTopDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.top_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top_domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.top_domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsTopDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.top_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsTopDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsTopDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.top_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top_domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.top_domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsTopDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.top_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsTopDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsDatabaseTopDomainsQueryKey() {
  return ['stats', '/stats/database/top_domains'] as const
}

export function getStatsDatabaseTopDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.top_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stats.database.top_domains.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.stats.database.top_domains.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.stats.database.top_domains.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDatabaseTopDomainsQueryKey>
  >({
    queryKey: getStatsDatabaseTopDomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.database.top_domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDatabaseTopDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.top_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stats.database.top_domains.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.database.top_domains.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDatabaseTopDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.top_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsDatabaseTopDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsDatabaseTopDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.top_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stats.database.top_domains.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.database.top_domains.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDatabaseTopDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.top_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsDatabaseTopDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsTopClientsQueryKey() {
  return ['stats', '/stats/top_clients'] as const
}

export function getStatsTopClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.top_clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top_clients.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.top_clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.top_clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsTopClientsQueryKey>
  >({
    queryKey: getStatsTopClientsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.top_clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsTopClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.top_clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top_clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.top_clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsTopClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.top_clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsTopClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsTopClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.top_clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.top_clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.top_clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsTopClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.top_clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsTopClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsDatabaseTopClientsQueryKey() {
  return ['stats', '/stats/database/top_clients'] as const
}

export function getStatsDatabaseTopClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.top_clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stats.database.top_clients.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.stats.database.top_clients.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.stats.database.top_clients.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDatabaseTopClientsQueryKey>
  >({
    queryKey: getStatsDatabaseTopClientsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.database.top_clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDatabaseTopClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.top_clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stats.database.top_clients.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.database.top_clients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDatabaseTopClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.top_clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsDatabaseTopClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsDatabaseTopClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.top_clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stats.database.top_clients.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.database.top_clients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDatabaseTopClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.top_clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsDatabaseTopClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsQueryTypesQueryKey() {
  return ['stats', '/stats/query_types'] as const
}

export function getStatsQueryTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.query_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.query_types.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.query_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.query_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsQueryTypesQueryKey>
  >({
    queryKey: getStatsQueryTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.query_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsQueryTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.query_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.query_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.query_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.query_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsQueryTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsQueryTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.query_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.query_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.query_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.query_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsQueryTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsDatabaseQueryTypesQueryKey() {
  return ['stats', '/stats/database/query_types'] as const
}

export function getStatsDatabaseQueryTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.query_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stats.database.query_types.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.stats.database.query_types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.stats.database.query_types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDatabaseQueryTypesQueryKey>
  >({
    queryKey: getStatsDatabaseQueryTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.database.query_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDatabaseQueryTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.query_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stats.database.query_types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.database.query_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDatabaseQueryTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.query_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsDatabaseQueryTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsDatabaseQueryTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.database.query_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stats.database.query_types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.database.query_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDatabaseQueryTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.query_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsDatabaseQueryTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsRecentBlockedQueryKey(
  options?: Parameters<typeof client.stats.recent_blocked.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/recent_blocked', keyArgs] as const
}

export function getStatsRecentBlockedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.recent_blocked.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.recent_blocked.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.recent_blocked.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.recent_blocked.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsRecentBlockedQueryKey>
  >({
    queryKey: getStatsRecentBlockedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.recent_blocked.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsRecentBlocked<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.recent_blocked.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.recent_blocked.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.recent_blocked.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsRecentBlockedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.recent_blocked.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsRecentBlockedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsRecentBlocked<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.recent_blocked.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.recent_blocked.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stats.recent_blocked.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsRecentBlockedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.recent_blocked.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsRecentBlockedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHistoryQueryKey() {
  return ['history', '/history'] as const
}

export function getHistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(options?: Parameters<typeof client.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryQueryKey>
  >({
    queryKey: getHistoryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHistory<
  TData = Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHistory<
  TData = Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHistoryClientsQueryKey(
  options?: Parameters<typeof client.history.clients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/clients', keyArgs] as const
}

export function getHistoryClientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.history.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.history.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.history.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryClientsQueryKey>
  >({
    queryKey: getHistoryClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHistoryClients<
  TData = Extract<Awaited<ReturnType<typeof client.history.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.history.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHistoryClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHistoryClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHistoryClients<
  TData = Extract<Awaited<ReturnType<typeof client.history.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.history.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHistoryClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHistoryClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHistoryDatabaseQueryKey(
  options: Parameters<typeof client.history.database.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/database', keyArgs] as const
}

export function getHistoryDatabaseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.history.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.database.get>>['error'], null>,
>(options: Parameters<typeof client.history.database.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.history.database.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryDatabaseQueryKey>
  >({
    queryKey: getHistoryDatabaseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history.database.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHistoryDatabase<
  TData = Extract<Awaited<ReturnType<typeof client.history.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.database.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.history.database.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHistoryDatabaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.history.database.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHistoryDatabaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHistoryDatabase<
  TData = Extract<Awaited<ReturnType<typeof client.history.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.database.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.history.database.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHistoryDatabaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.history.database.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHistoryDatabaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHistoryDatabaseClientsQueryKey() {
  return ['history', '/history/database/clients'] as const
}

export function getHistoryDatabaseClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.history.database.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.database.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.history.database.clients.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.history.database.clients.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryDatabaseClientsQueryKey>
  >({
    queryKey: getHistoryDatabaseClientsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history.database.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHistoryDatabaseClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.history.database.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.database.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.history.database.clients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHistoryDatabaseClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.database.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHistoryDatabaseClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHistoryDatabaseClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.history.database.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.database.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.history.database.clients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHistoryDatabaseClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.database.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHistoryDatabaseClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQueriesQueryKey(options?: Parameters<typeof client.queries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queries', '/queries', keyArgs] as const
}

export function getQueriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.get>>['error'], null>,
>(options?: Parameters<typeof client.queries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesQueryKey>
  >({
    queryKey: getQueriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.queries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQueries<
  TData = Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQueriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQueries<
  TData = Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQueriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQueriesSuggestionsQueryKey() {
  return ['queries', '/queries/suggestions'] as const
}

export function getQueriesSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.queries.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.suggestions.get>>['error'], null>,
>(options?: Parameters<typeof client.queries.suggestions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.queries.suggestions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueriesSuggestionsQueryKey>
  >({
    queryKey: getQueriesSuggestionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.queries.suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQueriesSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.queries.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.suggestions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.queries.suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueriesSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queries.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQueriesSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQueriesSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.queries.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.suggestions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.queries.suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueriesSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queries.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQueriesSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDnsBlockingQueryKey() {
  return ['dns', '/dns/blocking'] as const
}

export function getDnsBlockingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dns.blocking.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dns.blocking.get>>['error'], null>,
>(options?: Parameters<typeof client.dns.blocking.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dns.blocking.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDnsBlockingQueryKey>
  >({
    queryKey: getDnsBlockingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.blocking.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDnsBlocking<
  TData = Extract<Awaited<ReturnType<typeof client.dns.blocking.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dns.blocking.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dns.blocking.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDnsBlockingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dns.blocking.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDnsBlockingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDnsBlocking<
  TData = Extract<Awaited<ReturnType<typeof client.dns.blocking.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dns.blocking.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dns.blocking.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDnsBlockingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dns.blocking.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDnsBlockingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDnsBlockingMutationKey() {
  return ['dns', '/dns/blocking', 'POST'] as const
}

export function getPostDnsBlockingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dns.blocking.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dns.blocking.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dns.blocking.post>[0]
      options?: Parameters<typeof client.dns.blocking.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDnsBlockingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.blocking.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDnsBlocking<
  TError = Exclude<Awaited<ReturnType<typeof client.dns.blocking.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dns.blocking.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dns.blocking.post>[0]
          options?: Parameters<typeof client.dns.blocking.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDnsBlockingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainsTypeKindDomainQueryKey(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.domains>>>[0],
) {
  return ['domains', '/domains/{type}/{kind}/{domain}', params, params2, params3] as const
}

export function getDomainsTypeKindDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.domains>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsTypeKindDomainQueryKey>
  >({
    queryKey: getDomainsTypeKindDomainQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsTypeKindDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.domains>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTypeKindDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDomainsTypeKindDomainQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomainsTypeKindDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.domains>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTypeKindDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDomainsTypeKindDomainQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDomainsTypeKindDomainMutationKey() {
  return ['domains', '/domains/{type}/{kind}/{domain}', 'PUT'] as const
}

export function getPutDomainsTypeKindDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.domains>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDomainsTypeKindDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params)(params2)(params3).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDomainsTypeKindDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.domains>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDomainsTypeKindDomainMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
    params3,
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

export function getDeleteDomainsTypeKindDomainMutationKey() {
  return ['domains', '/domains/{type}/{kind}/{domain}', 'DELETE'] as const
}

export function getDeleteDomainsTypeKindDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.domains>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainsTypeKindDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params)(params2)(params3).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainsTypeKindDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.domains>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']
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
  const mutationDefaults = getDeleteDomainsTypeKindDomainMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
    params3,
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

export function getDomainsTypeKindQueryKey(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
) {
  return ['domains', '/domains/{type}/{kind}', params, params2] as const
}

export function getDomainsTypeKindQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.domains>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsTypeKindQueryKey>
  >({
    queryKey: getDomainsTypeKindQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsTypeKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTypeKindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.domains>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDomainsTypeKindQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomainsTypeKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTypeKindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.domains>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDomainsTypeKindQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDomainsTypeKindMutationKey() {
  return ['domains', '/domains/{type}/{kind}', 'POST'] as const
}

export function getPostDomainsTypeKindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.domains>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.domains>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsTypeKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsTypeKind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.domains>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.domains>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomainsTypeKindMutationOptions<TError, TOnMutateResult>(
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

export function getDomainsTypeQueryKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{type}', params] as const
}

export function getDomainsTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsTypeQueryKey>
  >({
    queryKey: getDomainsTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDomainsQueryKey() {
  return ['domains', '/domains'] as const
}

export function getDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsQueryKey>
  >({
    queryKey: getDomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDomainsBatchDeleteMutationKey() {
  return ['domains:batchDelete', '/domains:batchDelete', 'POST'] as const
}

export function getPostDomainsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domains:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['domains:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['domains:batchDelete']['post']>[0]
      options?: Parameters<(typeof client)['domains:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domains:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domains:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['domains:batchDelete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['domains:batchDelete']['post']>[0]
          options?: Parameters<(typeof client)['domains:batchDelete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomainsBatchDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsNameQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{name}', params] as const
}

export function getGroupsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsNameQueryKey>
  >({
    queryKey: getGroupsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutGroupsNameMutationKey() {
  return ['groups', '/groups/{name}', 'PUT'] as const
}

export function getPutGroupsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGroupsNameMutationKey() {
  return ['groups', '/groups/{name}', 'DELETE'] as const
}

export function getDeleteGroupsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsQueryKey() {
  return ['groups', '/groups'] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.post>[0]
          options?: Parameters<typeof client.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupsBatchDeleteMutationKey() {
  return ['groups:batchDelete', '/groups:batchDelete', 'POST'] as const
}

export function getPostGroupsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['groups:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups:batchDelete']['post']>[0]
      options?: Parameters<(typeof client)['groups:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['groups:batchDelete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['groups:batchDelete']['post']>[0]
          options?: Parameters<(typeof client)['groups:batchDelete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsBatchDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClientsClientQueryKey(params: Parameters<typeof client.clients>[0]) {
  return ['clients', '/clients/{client}', params] as const
}

export function getClientsClientQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: Parameters<ReturnType<typeof client.clients>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsClientQueryKey>
  >({
    queryKey: getClientsClientQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClientsClient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsClientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientsClientQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClientsClient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsClientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientsClientQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutClientsClientMutationKey() {
  return ['clients', '/clients/{client}', 'PUT'] as const
}

export function getPutClientsClientMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clients>['put']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClientsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClientsClient<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.clients>['put']>[0]
          options?: Parameters<ReturnType<typeof client.clients>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutClientsClientMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteClientsClientMutationKey() {
  return ['clients', '/clients/{client}', 'DELETE'] as const
}

export function getDeleteClientsClientMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clients>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClientsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClientsClient<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.clients>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.clients>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClientsClientMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClientsQueryKey() {
  return ['clients', '/clients'] as const
}

export function getClientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsQueryKey>
  >({
    queryKey: getClientsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClients<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClients<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClientsMutationKey() {
  return ['clients', '/clients', 'POST'] as const
}

export function getPostClientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clients.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clients.post>[0]
      options?: Parameters<typeof client.clients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClients<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.clients.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.clients.post>[0]
          options?: Parameters<typeof client.clients.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClientsBatchDeleteMutationKey() {
  return ['clients:batchDelete', '/clients:batchDelete', 'POST'] as const
}

export function getPostClientsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['clients:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['clients:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['clients:batchDelete']['post']>[0]
      options?: Parameters<(typeof client)['clients:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['clients:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClientsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['clients:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['clients:batchDelete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['clients:batchDelete']['post']>[0]
          options?: Parameters<(typeof client)['clients:batchDelete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientsBatchDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClientsSuggestionsQueryKey(
  options?: Parameters<typeof client.clients._suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients/_suggestions', keyArgs] as const
}

export function getClientsSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.clients._suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients._suggestions.get>>['error'], null>,
>(options?: Parameters<typeof client.clients._suggestions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clients._suggestions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsSuggestionsQueryKey>
  >({
    queryKey: getClientsSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clients._suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClientsSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.clients._suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients._suggestions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.clients._suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients._suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientsSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClientsSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.clients._suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients._suggestions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.clients._suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients._suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientsSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListsListQueryKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{list}', params] as const
}

export function getListsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsListQueryKey>
  >({
    queryKey: getListsListQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListsListQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListsList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListsListQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutListsListMutationKey() {
  return ['lists', '/lists/{list}', 'PUT'] as const
}

export function getPutListsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsList<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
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
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutListsListMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteListsListMutationKey() {
  return ['lists', '/lists/{list}', 'DELETE'] as const
}

export function getDeleteListsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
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
    mutationKey: getDeleteListsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteListsList<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: Omit<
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
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteListsListMutationOptions<TError, TOnMutateResult>(params)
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

export function getListsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(options?: Parameters<typeof client.lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsQueryKey>
  >({
    queryKey: getListsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLists<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLists<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      options: Parameters<typeof client.lists.post>[1]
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.lists.post>[0]
          options: Parameters<typeof client.lists.post>[1]
        },
        TOnMutateResult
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

export function getPostListsBatchDeleteMutationKey() {
  return ['lists:batchDelete', '/lists:batchDelete', 'POST'] as const
}

export function getPostListsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['lists:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['lists:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['lists:batchDelete']['post']>[0]
      options?: Parameters<(typeof client)['lists:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['lists:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['lists:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['lists:batchDelete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['lists:batchDelete']['post']>[0]
          options?: Parameters<(typeof client)['lists:batchDelete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListsBatchDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInfoClientQueryKey() {
  return ['info', '/info/client'] as const
}

export function getInfoClientQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.client.get>>['error'], null>,
>(options?: Parameters<typeof client.info.client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoClientQueryKey>
  >({
    queryKey: getInfoClientQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.client.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoClient<
  TData = Extract<Awaited<ReturnType<typeof client.info.client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoClientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoClientQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoClient<
  TData = Extract<Awaited<ReturnType<typeof client.info.client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoClientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoClientQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoSystemQueryKey() {
  return ['info', '/info/system'] as const
}

export function getInfoSystemQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.system.get>>['error'], null>,
>(options?: Parameters<typeof client.info.system.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.system.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoSystemQueryKey>
  >({
    queryKey: getInfoSystemQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.system.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoSystem<
  TData = Extract<Awaited<ReturnType<typeof client.info.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.system.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.system.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoSystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.system.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoSystemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoSystem<
  TData = Extract<Awaited<ReturnType<typeof client.info.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.system.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.system.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoSystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.system.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoSystemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoDatabaseQueryKey() {
  return ['info', '/info/database'] as const
}

export function getInfoDatabaseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.database.get>>['error'], null>,
>(options?: Parameters<typeof client.info.database.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.database.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoDatabaseQueryKey>
  >({
    queryKey: getInfoDatabaseQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.database.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoDatabase<
  TData = Extract<Awaited<ReturnType<typeof client.info.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.database.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.database.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoDatabaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.database.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoDatabaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoDatabase<
  TData = Extract<Awaited<ReturnType<typeof client.info.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.database.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.database.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoDatabaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.database.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoDatabaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoFtlQueryKey() {
  return ['info', '/info/ftl'] as const
}

export function getInfoFtlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.ftl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.ftl.get>>['error'], null>,
>(options?: Parameters<typeof client.info.ftl.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.ftl.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoFtlQueryKey>
  >({
    queryKey: getInfoFtlQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.ftl.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoFtl<
  TData = Extract<Awaited<ReturnType<typeof client.info.ftl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.ftl.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.ftl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoFtlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.ftl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoFtlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoFtl<
  TData = Extract<Awaited<ReturnType<typeof client.info.ftl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.ftl.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.ftl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoFtlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.ftl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoFtlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoHostQueryKey() {
  return ['info', '/info/host'] as const
}

export function getInfoHostQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.host.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.host.get>>['error'], null>,
>(options?: Parameters<typeof client.info.host.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.host.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoHostQueryKey>
  >({
    queryKey: getInfoHostQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.host.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoHost<
  TData = Extract<Awaited<ReturnType<typeof client.info.host.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.host.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.host.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoHostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.host.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoHostQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoHost<
  TData = Extract<Awaited<ReturnType<typeof client.info.host.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.host.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.host.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoHostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.host.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoHostQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoSensorsQueryKey() {
  return ['info', '/info/sensors'] as const
}

export function getInfoSensorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.sensors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.sensors.get>>['error'], null>,
>(options?: Parameters<typeof client.info.sensors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.sensors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoSensorsQueryKey>
  >({
    queryKey: getInfoSensorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.sensors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoSensors<
  TData = Extract<Awaited<ReturnType<typeof client.info.sensors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.sensors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.sensors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoSensorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.sensors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoSensorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoSensors<
  TData = Extract<Awaited<ReturnType<typeof client.info.sensors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.sensors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.sensors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoSensorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.sensors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoSensorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoVersionQueryKey() {
  return ['info', '/info/version'] as const
}

export function getInfoVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.version.get>>['error'], null>,
>(options?: Parameters<typeof client.info.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoVersionQueryKey>
  >({
    queryKey: getInfoVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoVersion<
  TData = Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoVersion<
  TData = Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoMessagesQueryKey() {
  return ['info', '/info/messages'] as const
}

export function getInfoMessagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.messages.get>>['error'], null>,
>(options?: Parameters<typeof client.info.messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoMessagesQueryKey>
  >({
    queryKey: getInfoMessagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoMessages<
  TData = Extract<Awaited<ReturnType<typeof client.info.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoMessages<
  TData = Extract<Awaited<ReturnType<typeof client.info.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteInfoMessagesMessageIdMutationKey() {
  return ['info', '/info/messages/{message_id}', 'DELETE'] as const
}

export function getDeleteInfoMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.info.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.info.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.info.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.info.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.info.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInfoMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.info.messages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInfoMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.info.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.info.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info.messages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.info.messages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.info.messages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInfoMessagesMessageIdMutationOptions<TError, TOnMutateResult>(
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

export function getInfoMessagesCountQueryKey() {
  return ['info', '/info/messages/count'] as const
}

export function getInfoMessagesCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.info.messages.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.messages.count.get>>['error'], null>,
>(options?: Parameters<typeof client.info.messages.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.messages.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoMessagesCountQueryKey>
  >({
    queryKey: getInfoMessagesCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.messages.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoMessagesCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.info.messages.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.messages.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.info.messages.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoMessagesCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.messages.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoMessagesCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoMessagesCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.info.messages.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.messages.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.info.messages.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoMessagesCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.messages.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoMessagesCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoMetricsQueryKey() {
  return ['info', '/info/metrics'] as const
}

export function getInfoMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.info.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoMetricsQueryKey>
  >({
    queryKey: getInfoMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.info.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.info.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoLoginQueryKey() {
  return ['info', '/info/login'] as const
}

export function getInfoLoginQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.login.get>>['error'], null>,
>(options?: Parameters<typeof client.info.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoLoginQueryKey>
  >({
    queryKey: getInfoLoginQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoLogin<
  TData = Extract<Awaited<ReturnType<typeof client.info.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoLogin<
  TData = Extract<Awaited<ReturnType<typeof client.info.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsDnsmasqQueryKey() {
  return ['logs', '/logs/dnsmasq'] as const
}

export function getLogsDnsmasqQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.dnsmasq.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsDnsmasqQueryKey>
  >({
    queryKey: getLogsDnsmasqQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.dnsmasq.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogsDnsmasq<
  TData = Extract<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsDnsmasqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.dnsmasq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsDnsmasqQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsDnsmasq<
  TData = Extract<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsDnsmasqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.dnsmasq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsDnsmasqQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsFtlQueryKey(options?: Parameters<typeof client.logs.ftl.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/ftl', keyArgs] as const
}

export function getLogsFtlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.ftl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.ftl.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.ftl.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.ftl.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsFtlQueryKey>
  >({
    queryKey: getLogsFtlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.ftl.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogsFtl<
  TData = Extract<Awaited<ReturnType<typeof client.logs.ftl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.ftl.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.ftl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsFtlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.ftl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsFtlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsFtl<
  TData = Extract<Awaited<ReturnType<typeof client.logs.ftl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.ftl.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.ftl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsFtlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.ftl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsFtlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsWebserverQueryKey() {
  return ['logs', '/logs/webserver'] as const
}

export function getLogsWebserverQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.webserver.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.webserver.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.webserver.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.webserver.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsWebserverQueryKey>
  >({
    queryKey: getLogsWebserverQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.webserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogsWebserver<
  TData = Extract<Awaited<ReturnType<typeof client.logs.webserver.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.webserver.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.webserver.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsWebserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.webserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsWebserverQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsWebserver<
  TData = Extract<Awaited<ReturnType<typeof client.logs.webserver.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.webserver.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.webserver.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsWebserverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.webserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsWebserverQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEndpointsQueryKey() {
  return ['endpoints', '/endpoints'] as const
}

export function getEndpointsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.get>>['error'], null>,
>(options?: Parameters<typeof client.endpoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsQueryKey>
  >({
    queryKey: getEndpointsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEndpoints<
  TData = Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEndpoints<
  TData = Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigQueryKey(options?: Parameters<typeof client.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['config', '/config', keyArgs] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchConfigMutationKey() {
  return ['config', '/config', 'PATCH'] as const
}

export function getPatchConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.config.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.config.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.config.patch>[0]
      options?: Parameters<typeof client.config.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.config.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.config.patch>[0]
          options?: Parameters<typeof client.config.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConfigPropertiesQueryKey() {
  return ['config', '/config/_properties'] as const
}

export function getConfigPropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.config._properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config._properties.get>>['error'], null>,
>(options?: Parameters<typeof client.config._properties.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config._properties.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigPropertiesQueryKey>
  >({
    queryKey: getConfigPropertiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config._properties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigProperties<
  TData = Extract<
    Awaited<ReturnType<typeof client.config._properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config._properties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config._properties.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config._properties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigPropertiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigProperties<
  TData = Extract<
    Awaited<ReturnType<typeof client.config._properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config._properties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config._properties.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config._properties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigPropertiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigElementQueryKey(params: Parameters<typeof client.config>[0]) {
  return ['config', '/config/{element}', params] as const
}

export function getConfigElementQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.config>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.config>[0],
  options?: Parameters<ReturnType<typeof client.config>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.config>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigElementQueryKey>
  >({
    queryKey: getConfigElementQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .config(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConfigElement<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.config>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.config>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.config>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigElementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.config>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigElementQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigElement<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.config>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.config>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.config>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigElementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.config>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigElementQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutConfigElementValueMutationKey() {
  return ['config', '/config/{element}/{value}', 'PUT'] as const
}

export function getPutConfigElementValueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.config>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.config>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConfigElementValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConfigElementValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.config>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.config>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConfigElementValueMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteConfigElementValueMutationKey() {
  return ['config', '/config/{element}/{value}', 'DELETE'] as const
}

export function getDeleteConfigElementValueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.config>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.config>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConfigElementValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConfigElementValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.config>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.config>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConfigElementValueMutationOptions<TError, TOnMutateResult>(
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

export function getNetworkDevicesQueryKey(
  options?: Parameters<typeof client.network.devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network', '/network/devices', keyArgs] as const
}

export function getNetworkDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.network.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.network.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.network.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkDevicesQueryKey>
  >({
    queryKey: getNetworkDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.network.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkDevices<
  TData = Extract<Awaited<ReturnType<typeof client.network.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkDevices<
  TData = Extract<Awaited<ReturnType<typeof client.network.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteNetworkDevicesDeviceIdMutationKey() {
  return ['network', '/network/devices/{device_id}', 'DELETE'] as const
}

export function getDeleteNetworkDevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.network.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.network.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.network.devices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.network.devices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.network.devices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworkDevicesDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.network.devices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworkDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.network.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.network.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.network.devices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.network.devices>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.network.devices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNetworkDevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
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

export function getNetworkGatewayQueryKey() {
  return ['network', '/network/gateway'] as const
}

export function getNetworkGatewayQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.network.gateway.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.gateway.get>>['error'], null>,
>(options?: Parameters<typeof client.network.gateway.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.network.gateway.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkGatewayQueryKey>
  >({
    queryKey: getNetworkGatewayQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.network.gateway.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkGateway<
  TData = Extract<Awaited<ReturnType<typeof client.network.gateway.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.gateway.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.gateway.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkGatewayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.gateway.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkGatewayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkGateway<
  TData = Extract<Awaited<ReturnType<typeof client.network.gateway.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.gateway.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.gateway.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkGatewayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.gateway.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkGatewayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworkRoutesQueryKey(
  options?: Parameters<typeof client.network.routes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network', '/network/routes', keyArgs] as const
}

export function getNetworkRoutesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.network.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.routes.get>>['error'], null>,
>(options?: Parameters<typeof client.network.routes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.network.routes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkRoutesQueryKey>
  >({
    queryKey: getNetworkRoutesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.network.routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkRoutes<
  TData = Extract<Awaited<ReturnType<typeof client.network.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.routes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkRoutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkRoutes<
  TData = Extract<Awaited<ReturnType<typeof client.network.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.routes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkRoutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworkInterfacesQueryKey() {
  return ['network', '/network/interfaces'] as const
}

export function getNetworkInterfacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.network.interfaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.interfaces.get>>['error'], null>,
>(options?: Parameters<typeof client.network.interfaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.network.interfaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkInterfacesQueryKey>
  >({
    queryKey: getNetworkInterfacesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.network.interfaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkInterfaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.network.interfaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.interfaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.interfaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkInterfacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.interfaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkInterfacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkInterfaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.network.interfaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.interfaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.interfaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkInterfacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.interfaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkInterfacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeleporterQueryKey() {
  return ['teleporter', '/teleporter'] as const
}

export function getTeleporterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teleporter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teleporter.get>>['error'], null>,
>(options?: Parameters<typeof client.teleporter.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teleporter.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeleporterQueryKey>
  >({
    queryKey: getTeleporterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teleporter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeleporter<
  TData = Extract<Awaited<ReturnType<typeof client.teleporter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teleporter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teleporter.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeleporterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teleporter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeleporterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeleporter<
  TData = Extract<Awaited<ReturnType<typeof client.teleporter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teleporter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teleporter.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeleporterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teleporter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeleporterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTeleporterMutationKey() {
  return ['teleporter', '/teleporter', 'POST'] as const
}

export function getPostTeleporterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.teleporter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.teleporter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.teleporter.post>[0]
      options?: Parameters<typeof client.teleporter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeleporterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teleporter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeleporter<
  TError = Exclude<Awaited<ReturnType<typeof client.teleporter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.teleporter.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.teleporter.post>[0]
          options?: Parameters<typeof client.teleporter.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeleporterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionGravityMutationKey() {
  return ['action', '/action/gravity', 'POST'] as const
}

export function getPostActionGravityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.action.gravity.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.action.gravity.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.action.gravity.post>[0]
      options?: Parameters<typeof client.action.gravity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGravityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.action.gravity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGravity<
  TError = Exclude<Awaited<ReturnType<typeof client.action.gravity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.action.gravity.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.action.gravity.post>[0]
          options?: Parameters<typeof client.action.gravity.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGravityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionRestartdnsMutationKey() {
  return ['action', '/action/restartdns', 'POST'] as const
}

export function getPostActionRestartdnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.action.restartdns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.action.restartdns.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.action.restartdns.post>[0]
      options?: Parameters<typeof client.action.restartdns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRestartdnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.action.restartdns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRestartdns<
  TError = Exclude<Awaited<ReturnType<typeof client.action.restartdns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.action.restartdns.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.action.restartdns.post>[0]
          options?: Parameters<typeof client.action.restartdns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRestartdnsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionFlushLogsMutationKey() {
  return ['action', '/action/flush/logs', 'POST'] as const
}

export function getPostActionFlushLogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.action.flush.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.action.flush.logs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.action.flush.logs.post>[0]
      options?: Parameters<typeof client.action.flush.logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionFlushLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.action.flush.logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionFlushLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.action.flush.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.action.flush.logs.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.action.flush.logs.post>[0]
          options?: Parameters<typeof client.action.flush.logs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionFlushLogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionFlushArpMutationKey() {
  return ['action', '/action/flush/arp', 'POST'] as const
}

export function getPostActionFlushArpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.action.flush.arp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.action.flush.arp.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.action.flush.arp.post>[0]
      options?: Parameters<typeof client.action.flush.arp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionFlushArpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.action.flush.arp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionFlushArp<
  TError = Exclude<Awaited<ReturnType<typeof client.action.flush.arp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.action.flush.arp.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.action.flush.arp.post>[0]
          options?: Parameters<typeof client.action.flush.arp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionFlushArpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionFlushNetworkMutationKey() {
  return ['action', '/action/flush/network', 'POST'] as const
}

export function getPostActionFlushNetworkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.action.flush.network.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.action.flush.network.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.action.flush.network.post>[0]
      options?: Parameters<typeof client.action.flush.network.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionFlushNetworkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.action.flush.network.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionFlushNetwork<
  TError = Exclude<Awaited<ReturnType<typeof client.action.flush.network.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.flush.network.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.action.flush.network.post>[0]
          options?: Parameters<typeof client.action.flush.network.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionFlushNetworkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDhcpLeasesQueryKey() {
  return ['dhcp', '/dhcp/leases'] as const
}

export function getDhcpLeasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dhcp.leases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dhcp.leases.get>>['error'], null>,
>(options?: Parameters<typeof client.dhcp.leases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dhcp.leases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDhcpLeasesQueryKey>
  >({
    queryKey: getDhcpLeasesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dhcp.leases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDhcpLeases<
  TData = Extract<Awaited<ReturnType<typeof client.dhcp.leases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dhcp.leases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dhcp.leases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDhcpLeasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dhcp.leases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDhcpLeasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDhcpLeases<
  TData = Extract<Awaited<ReturnType<typeof client.dhcp.leases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dhcp.leases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dhcp.leases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDhcpLeasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dhcp.leases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDhcpLeasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDhcpLeasesIpMutationKey() {
  return ['dhcp', '/dhcp/leases/{ip}', 'DELETE'] as const
}

export function getDeleteDhcpLeasesIpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dhcp.leases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dhcp.leases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dhcp.leases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dhcp.leases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dhcp.leases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDhcpLeasesIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dhcp.leases(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDhcpLeasesIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dhcp.leases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dhcp.leases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dhcp.leases>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dhcp.leases>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dhcp.leases>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDhcpLeasesIpMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchDomainQueryKey(
  params: Parameters<typeof client.search>[0],
  options?: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{domain}', params, keyArgs] as const
}

export function getSearchDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.search>[0],
  options?: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchDomainQueryKey>
  >({
    queryKey: getSearchDomainQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSearchDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSearchDomainQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSearchDomainQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocsQueryKey() {
  return ['docs', '/docs'] as const
}

export function getDocsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.get>>['error'], null>,
>(options?: Parameters<typeof client.docs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocsQueryKey>
  >({
    queryKey: getDocsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.docs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocs<
  TData = Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.docs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocs<
  TData = Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.docs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPaddQueryKey(options?: Parameters<typeof client.padd.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['padd', '/padd', keyArgs] as const
}

export function getPaddQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.padd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.padd.get>>['error'], null>,
>(options?: Parameters<typeof client.padd.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.padd.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaddQueryKey>
  >({
    queryKey: getPaddQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.padd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePadd<
  TData = Extract<Awaited<ReturnType<typeof client.padd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.padd.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.padd.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaddQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.padd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaddQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePadd<
  TData = Extract<Awaited<ReturnType<typeof client.padd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.padd.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.padd.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaddQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.padd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaddQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
