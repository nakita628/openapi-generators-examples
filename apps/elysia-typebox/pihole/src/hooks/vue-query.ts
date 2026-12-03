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

export function getAuthQueryOptions(options?: Parameters<typeof client.auth.get>[0]) {
  return {
    queryKey: getAuthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.post>[0]
            options?: Parameters<typeof client.auth.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.delete>[0]
            options?: Parameters<typeof client.auth.delete>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.session>[0]>) {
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
      const { data, error } = await client.auth.session(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.session>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAuthSessionsQueryOptions(
  options?: Parameters<typeof client.auth.sessions.get>[0],
) {
  return {
    queryKey: getAuthSessionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthSessions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.sessions.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthSessionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.sessions.get({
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

export function getAuthTotpQueryKey() {
  return ['auth', '/auth/totp'] as const
}

export function getAuthTotpQueryOptions(options?: Parameters<typeof client.auth.totp.get>[0]) {
  return {
    queryKey: getAuthTotpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.totp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthTotp<
  TData = Extract<Awaited<ReturnType<typeof client.auth.totp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.totp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.totp.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.totp.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthTotpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.totp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthTotpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.totp.get({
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

export function getAuthAppQueryKey() {
  return ['auth', '/auth/app'] as const
}

export function getAuthAppQueryOptions(options?: Parameters<typeof client.auth.app.get>[0]) {
  return {
    queryKey: getAuthAppQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.app.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthApp<
  TData = Extract<Awaited<ReturnType<typeof client.auth.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.app.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.app.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthAppQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.app.get({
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

export function getStatsSummaryQueryKey() {
  return ['stats', '/stats/summary'] as const
}

export function getStatsSummaryQueryOptions(
  options?: Parameters<typeof client.stats.summary.get>[0],
) {
  return {
    queryKey: getStatsSummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsSummary<
  TData = Extract<Awaited<ReturnType<typeof client.stats.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.summary.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.summary.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsSummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.summary.get({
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

export function getStatsDatabaseSummaryQueryKey() {
  return ['stats', '/stats/database/summary'] as const
}

export function getStatsDatabaseSummaryQueryOptions(
  options?: Parameters<typeof client.stats.database.summary.get>[0],
) {
  return {
    queryKey: getStatsDatabaseSummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.database.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.database.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.database.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsDatabaseSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsDatabaseSummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.database.summary.get({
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

export function getStatsUpstreamsQueryKey() {
  return ['stats', '/stats/upstreams'] as const
}

export function getStatsUpstreamsQueryOptions(
  options?: Parameters<typeof client.stats.upstreams.get>[0],
) {
  return {
    queryKey: getStatsUpstreamsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.upstreams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsUpstreams<
  TData = Extract<Awaited<ReturnType<typeof client.stats.upstreams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.upstreams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.upstreams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.upstreams.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsUpstreamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.upstreams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsUpstreamsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.upstreams.get({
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

export function getStatsDatabaseUpstreamsQueryKey() {
  return ['stats', '/stats/database/upstreams'] as const
}

export function getStatsDatabaseUpstreamsQueryOptions(
  options?: Parameters<typeof client.stats.database.upstreams.get>[0],
) {
  return {
    queryKey: getStatsDatabaseUpstreamsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.database.upstreams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.database.upstreams.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.database.upstreams.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsDatabaseUpstreamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.upstreams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsDatabaseUpstreamsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.database.upstreams.get({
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

export function getStatsTopDomainsQueryKey(
  options?: Parameters<typeof client.stats.top_domains.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/top_domains', keyArgs] as const
}

export function getStatsTopDomainsQueryOptions(
  options?: Parameters<typeof client.stats.top_domains.get>[0],
) {
  return {
    queryKey: getStatsTopDomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.top_domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.top_domains.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.top_domains.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsTopDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.top_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsTopDomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.top_domains.get({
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

export function getStatsDatabaseTopDomainsQueryKey() {
  return ['stats', '/stats/database/top_domains'] as const
}

export function getStatsDatabaseTopDomainsQueryOptions(
  options?: Parameters<typeof client.stats.database.top_domains.get>[0],
) {
  return {
    queryKey: getStatsDatabaseTopDomainsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.database.top_domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.database.top_domains.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.database.top_domains.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsDatabaseTopDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.top_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsDatabaseTopDomainsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.database.top_domains.get({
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

export function getStatsTopClientsQueryKey() {
  return ['stats', '/stats/top_clients'] as const
}

export function getStatsTopClientsQueryOptions(
  options?: Parameters<typeof client.stats.top_clients.get>[0],
) {
  return {
    queryKey: getStatsTopClientsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.top_clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.top_clients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.top_clients.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsTopClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.top_clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsTopClientsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.top_clients.get({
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

export function getStatsDatabaseTopClientsQueryKey() {
  return ['stats', '/stats/database/top_clients'] as const
}

export function getStatsDatabaseTopClientsQueryOptions(
  options?: Parameters<typeof client.stats.database.top_clients.get>[0],
) {
  return {
    queryKey: getStatsDatabaseTopClientsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.database.top_clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.database.top_clients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.database.top_clients.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsDatabaseTopClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.top_clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsDatabaseTopClientsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.database.top_clients.get({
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

export function getStatsQueryTypesQueryKey() {
  return ['stats', '/stats/query_types'] as const
}

export function getStatsQueryTypesQueryOptions(
  options?: Parameters<typeof client.stats.query_types.get>[0],
) {
  return {
    queryKey: getStatsQueryTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.query_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.query_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.query_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsQueryTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.query_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsQueryTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.query_types.get({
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

export function getStatsDatabaseQueryTypesQueryKey() {
  return ['stats', '/stats/database/query_types'] as const
}

export function getStatsDatabaseQueryTypesQueryOptions(
  options?: Parameters<typeof client.stats.database.query_types.get>[0],
) {
  return {
    queryKey: getStatsDatabaseQueryTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.database.query_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.database.query_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.database.query_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsDatabaseQueryTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.database.query_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsDatabaseQueryTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.database.query_types.get({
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

export function getStatsRecentBlockedQueryKey(
  options?: Parameters<typeof client.stats.recent_blocked.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/recent_blocked', keyArgs] as const
}

export function getStatsRecentBlockedQueryOptions(
  options?: Parameters<typeof client.stats.recent_blocked.get>[0],
) {
  return {
    queryKey: getStatsRecentBlockedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.recent_blocked.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.recent_blocked.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.recent_blocked.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsRecentBlockedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.recent_blocked.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsRecentBlockedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.recent_blocked.get({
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

export function getHistoryQueryKey() {
  return ['history', '/history'] as const
}

export function getHistoryQueryOptions(options?: Parameters<typeof client.history.get>[0]) {
  return {
    queryKey: getHistoryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHistory<
  TData = Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
          ReturnType<typeof getHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHistoryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.history.get({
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

export function getHistoryClientsQueryKey(
  options?: Parameters<typeof client.history.clients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/clients', keyArgs] as const
}

export function getHistoryClientsQueryOptions(
  options?: Parameters<typeof client.history.clients.get>[0],
) {
  return {
    queryKey: getHistoryClientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.history.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHistoryClients<
  TData = Extract<Awaited<ReturnType<typeof client.history.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.history.clients.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.history.clients.get>>, { error: null }>['data'],
          ReturnType<typeof getHistoryClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHistoryClientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.history.clients.get({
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

export function getHistoryDatabaseQueryKey(
  options: Parameters<typeof client.history.database.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/database', keyArgs] as const
}

export function getHistoryDatabaseQueryOptions(
  options: Parameters<typeof client.history.database.get>[0],
) {
  return {
    queryKey: getHistoryDatabaseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.history.database.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHistoryDatabase<
  TData = Extract<Awaited<ReturnType<typeof client.history.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.database.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.history.database.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.history.database.get>>, { error: null }>['data'],
          ReturnType<typeof getHistoryDatabaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.history.database.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHistoryDatabaseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.history.database.get({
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

export function getHistoryDatabaseClientsQueryKey() {
  return ['history', '/history/database/clients'] as const
}

export function getHistoryDatabaseClientsQueryOptions(
  options?: Parameters<typeof client.history.database.clients.get>[0],
) {
  return {
    queryKey: getHistoryDatabaseClientsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.history.database.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.history.database.clients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.history.database.clients.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHistoryDatabaseClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.database.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHistoryDatabaseClientsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.history.database.clients.get({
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

export function getQueriesQueryKey(options?: Parameters<typeof client.queries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queries', '/queries', keyArgs] as const
}

export function getQueriesQueryOptions(options?: Parameters<typeof client.queries.get>[0]) {
  return {
    queryKey: getQueriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.queries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueries<
  TData = Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.queries.get>>, { error: null }>['data'],
          ReturnType<typeof getQueriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.queries.get({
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

export function getQueriesSuggestionsQueryKey() {
  return ['queries', '/queries/suggestions'] as const
}

export function getQueriesSuggestionsQueryOptions(
  options?: Parameters<typeof client.queries.suggestions.get>[0],
) {
  return {
    queryKey: getQueriesSuggestionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.queries.suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.queries.suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.queries.suggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueriesSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queries.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueriesSuggestionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.queries.suggestions.get({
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

export function getDnsBlockingQueryKey() {
  return ['dns', '/dns/blocking'] as const
}

export function getDnsBlockingQueryOptions(
  options?: Parameters<typeof client.dns.blocking.get>[0],
) {
  return {
    queryKey: getDnsBlockingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.blocking.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDnsBlocking<
  TData = Extract<Awaited<ReturnType<typeof client.dns.blocking.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dns.blocking.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dns.blocking.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dns.blocking.get>>, { error: null }>['data'],
          ReturnType<typeof getDnsBlockingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dns.blocking.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDnsBlockingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.blocking.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dns.blocking.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dns.blocking.post>[0]
            options?: Parameters<typeof client.dns.blocking.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.domains>>>[0]>,
) {
  return [
    'domains',
    '/domains/{type}/{kind}/{domain}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDomainsTypeKindDomainQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.domains>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsTypeKindDomainQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.domains>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsTypeKindDomainQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomainsTypeKindDomainQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.domains>>>[0]>,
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
      const { data, error } = await client
        .domains(toValue(params))(toValue(params2))(toValue(params3))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.domains>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.domains>>>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.domains>>>[0]>,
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
      const { data, error } = await client
        .domains(toValue(params))(toValue(params2))(toValue(params3))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.domains>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.domains>>>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
) {
  return ['domains', '/domains/{type}/{kind}', toValue(params), toValue(params2)] as const
}

export function getDomainsTypeKindQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.domains>>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsTypeKindQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsTypeKindQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomainsTypeKindQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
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
      const { data, error } = await client
        .domains(toValue(params))(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDomainsTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
) {
  return ['domains', '/domains/{type}', toValue(params)] as const
}

export function getDomainsTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainsQueryKey() {
  return ['domains', '/domains'] as const
}

export function getDomainsQueryOptions(options?: Parameters<typeof client.domains.get>[0]) {
  return {
    queryKey: getDomainsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          ReturnType<typeof getDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getGroupsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
) {
  return ['groups', '/groups/{name}', toValue(params)] as const
}

export function getGroupsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGroupsNameMutationKey() {
  return ['groups', '/groups/{name}', 'PUT'] as const
}

export function getPutGroupsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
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
      const { data, error } = await client.groups(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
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
      const { data, error } = await client.groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getGroupsQueryOptions(options?: Parameters<typeof client.groups.get>[0]) {
  return {
    queryKey: getGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          ReturnType<typeof getGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getClientsClientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clients>[0]>,
) {
  return ['clients', '/clients/{client}', toValue(params)] as const
}

export function getClientsClientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clients>[0]>,
  options?: Parameters<ReturnType<typeof client.clients>['get']>[0],
) {
  return {
    queryKey: computed(() => getClientsClientQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clients(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClientsClient<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClientsClientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClientsClientQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clients(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutClientsClientMutationKey() {
  return ['clients', '/clients/{client}', 'PUT'] as const
}

export function getPutClientsClientMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clients>[0]>) {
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
      const { data, error } = await client.clients(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClientsClient<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.clients>[0]>) {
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
      const { data, error } = await client.clients(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClientsClient<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getClientsQueryOptions(options?: Parameters<typeof client.clients.get>[0]) {
  return {
    queryKey: getClientsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClients<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
          ReturnType<typeof getClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClientsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.clients.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.clients.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.clients.post>[0]
            options?: Parameters<typeof client.clients.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getClientsSuggestionsQueryOptions(
  options?: Parameters<typeof client.clients._suggestions.get>[0],
) {
  return {
    queryKey: getClientsSuggestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.clients._suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.clients._suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.clients._suggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClientsSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients._suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClientsSuggestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.clients._suggestions.get({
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

export function getListsListQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return ['lists', '/lists/{list}', toValue(params)] as const
}

export function getListsListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsListQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListsList<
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
          ReturnType<typeof getListsListQueryKey>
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
      queryKey: computed(() => getListsListQueryKey(params)),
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

export function getPutListsListMutationKey() {
  return ['lists', '/lists/{list}', 'PUT'] as const
}

export function getPutListsListMutationOptions<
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
    mutationKey: getPutListsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsList<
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
    mutationKey: getDeleteListsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteListsList<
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.lists.post>[0]
            options: Parameters<typeof client.lists.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getInfoClientQueryOptions(options?: Parameters<typeof client.info.client.get>[0]) {
  return {
    queryKey: getInfoClientQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.client.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoClient<
  TData = Extract<Awaited<ReturnType<typeof client.info.client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.client.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoClientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoClientQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.client.get({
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

export function getInfoSystemQueryKey() {
  return ['info', '/info/system'] as const
}

export function getInfoSystemQueryOptions(options?: Parameters<typeof client.info.system.get>[0]) {
  return {
    queryKey: getInfoSystemQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.system.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoSystem<
  TData = Extract<Awaited<ReturnType<typeof client.info.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.system.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.system.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.system.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoSystemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.system.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoSystemQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.system.get({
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

export function getInfoDatabaseQueryKey() {
  return ['info', '/info/database'] as const
}

export function getInfoDatabaseQueryOptions(
  options?: Parameters<typeof client.info.database.get>[0],
) {
  return {
    queryKey: getInfoDatabaseQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.database.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoDatabase<
  TData = Extract<Awaited<ReturnType<typeof client.info.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.database.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.database.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.database.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoDatabaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.database.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoDatabaseQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.database.get({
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

export function getInfoFtlQueryKey() {
  return ['info', '/info/ftl'] as const
}

export function getInfoFtlQueryOptions(options?: Parameters<typeof client.info.ftl.get>[0]) {
  return {
    queryKey: getInfoFtlQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.ftl.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoFtl<
  TData = Extract<Awaited<ReturnType<typeof client.info.ftl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.ftl.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.ftl.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.ftl.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoFtlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.ftl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoFtlQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.ftl.get({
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

export function getInfoHostQueryKey() {
  return ['info', '/info/host'] as const
}

export function getInfoHostQueryOptions(options?: Parameters<typeof client.info.host.get>[0]) {
  return {
    queryKey: getInfoHostQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.host.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoHost<
  TData = Extract<Awaited<ReturnType<typeof client.info.host.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.host.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.host.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.host.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoHostQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.host.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoHostQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.host.get({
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

export function getInfoSensorsQueryKey() {
  return ['info', '/info/sensors'] as const
}

export function getInfoSensorsQueryOptions(
  options?: Parameters<typeof client.info.sensors.get>[0],
) {
  return {
    queryKey: getInfoSensorsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.sensors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoSensors<
  TData = Extract<Awaited<ReturnType<typeof client.info.sensors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.sensors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.sensors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.sensors.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoSensorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.sensors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoSensorsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.sensors.get({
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

export function getInfoVersionQueryKey() {
  return ['info', '/info/version'] as const
}

export function getInfoVersionQueryOptions(
  options?: Parameters<typeof client.info.version.get>[0],
) {
  return {
    queryKey: getInfoVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoVersion<
  TData = Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.version.get({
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

export function getInfoMessagesQueryKey() {
  return ['info', '/info/messages'] as const
}

export function getInfoMessagesQueryOptions(
  options?: Parameters<typeof client.info.messages.get>[0],
) {
  return {
    queryKey: getInfoMessagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoMessages<
  TData = Extract<Awaited<ReturnType<typeof client.info.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.messages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.messages.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoMessagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.messages.get({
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

export function getDeleteInfoMessagesMessageIdMutationKey() {
  return ['info', '/info/messages/{message_id}', 'DELETE'] as const
}

export function getDeleteInfoMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.info.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.info.messages>[0]>) {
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
      const { data, error } = await client.info.messages(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.info.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getInfoMessagesCountQueryOptions(
  options?: Parameters<typeof client.info.messages.count.get>[0],
) {
  return {
    queryKey: getInfoMessagesCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.messages.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.info.messages.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.info.messages.count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInfoMessagesCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.messages.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoMessagesCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.messages.count.get({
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

export function getInfoMetricsQueryKey() {
  return ['info', '/info/metrics'] as const
}

export function getInfoMetricsQueryOptions(
  options?: Parameters<typeof client.info.metrics.get>[0],
) {
  return {
    queryKey: getInfoMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.info.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.metrics.get({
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

export function getInfoLoginQueryKey() {
  return ['info', '/info/login'] as const
}

export function getInfoLoginQueryOptions(options?: Parameters<typeof client.info.login.get>[0]) {
  return {
    queryKey: getInfoLoginQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoLogin<
  TData = Extract<Awaited<ReturnType<typeof client.info.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.login.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.login.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoLoginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoLoginQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.login.get({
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

export function getLogsDnsmasqQueryKey() {
  return ['logs', '/logs/dnsmasq'] as const
}

export function getLogsDnsmasqQueryOptions(
  options?: Parameters<typeof client.logs.dnsmasq.get>[0],
) {
  return {
    queryKey: getLogsDnsmasqQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.dnsmasq.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsDnsmasq<
  TData = Extract<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.dnsmasq.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsDnsmasqQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.dnsmasq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsDnsmasqQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.dnsmasq.get({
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

export function getLogsFtlQueryKey(options?: Parameters<typeof client.logs.ftl.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/ftl', keyArgs] as const
}

export function getLogsFtlQueryOptions(options?: Parameters<typeof client.logs.ftl.get>[0]) {
  return {
    queryKey: getLogsFtlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.ftl.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsFtl<
  TData = Extract<Awaited<ReturnType<typeof client.logs.ftl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.ftl.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.ftl.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.ftl.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsFtlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.ftl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsFtlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.ftl.get({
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

export function getLogsWebserverQueryKey() {
  return ['logs', '/logs/webserver'] as const
}

export function getLogsWebserverQueryOptions(
  options?: Parameters<typeof client.logs.webserver.get>[0],
) {
  return {
    queryKey: getLogsWebserverQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.webserver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsWebserver<
  TData = Extract<Awaited<ReturnType<typeof client.logs.webserver.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.webserver.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.webserver.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.webserver.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsWebserverQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.webserver.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsWebserverQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.webserver.get({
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

export function getEndpointsQueryKey() {
  return ['endpoints', '/endpoints'] as const
}

export function getEndpointsQueryOptions(options?: Parameters<typeof client.endpoints.get>[0]) {
  return {
    queryKey: getEndpointsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEndpoints<
  TData = Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
          ReturnType<typeof getEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEndpointsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.endpoints.get({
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

export function getConfigQueryKey(options?: Parameters<typeof client.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['config', '/config', keyArgs] as const
}

export function getConfigQueryOptions(options?: Parameters<typeof client.config.get>[0]) {
  return {
    queryKey: getConfigQueryKey(options),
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
      queryKey: getConfigQueryKey(clientOptions),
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.config.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.config.patch>[0]
            options?: Parameters<typeof client.config.patch>[1]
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

export function getConfigPropertiesQueryOptions(
  options?: Parameters<typeof client.config._properties.get>[0],
) {
  return {
    queryKey: getConfigPropertiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config._properties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.config._properties.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.config._properties.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConfigPropertiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config._properties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigPropertiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config._properties.get({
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

export function getConfigElementQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.config>[0]>,
) {
  return ['config', '/config/{element}', toValue(params)] as const
}

export function getConfigElementQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.config>[0]>,
  options?: Parameters<ReturnType<typeof client.config>['get']>[0],
) {
  return {
    queryKey: computed(() => getConfigElementQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .config(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConfigElement<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.config>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.config>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.config>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.config>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConfigElementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.config>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConfigElementQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .config(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
  params: MaybeRefOrGetter<Parameters<typeof client.config>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.config>>[0]>,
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
      const { data, error } = await client
        .config(toValue(params))(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.config>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.config>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.config>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.config>>[0]>,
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
      const { data, error } = await client
        .config(toValue(params))(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.config>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.config>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getNetworkDevicesQueryOptions(
  options?: Parameters<typeof client.network.devices.get>[0],
) {
  return {
    queryKey: getNetworkDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.network.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNetworkDevices<
  TData = Extract<Awaited<ReturnType<typeof client.network.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.network.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.network.devices.get>>, { error: null }>['data'],
          ReturnType<typeof getNetworkDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNetworkDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.network.devices.get({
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

export function getDeleteNetworkDevicesDeviceIdMutationKey() {
  return ['network', '/network/devices/{device_id}', 'DELETE'] as const
}

export function getDeleteNetworkDevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.network.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.network.devices>[0]>) {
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
      const { data, error } = await client.network.devices(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.network.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getNetworkGatewayQueryOptions(
  options?: Parameters<typeof client.network.gateway.get>[0],
) {
  return {
    queryKey: getNetworkGatewayQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.network.gateway.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNetworkGateway<
  TData = Extract<Awaited<ReturnType<typeof client.network.gateway.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.gateway.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.network.gateway.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.network.gateway.get>>, { error: null }>['data'],
          ReturnType<typeof getNetworkGatewayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.gateway.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNetworkGatewayQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.network.gateway.get({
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

export function getNetworkRoutesQueryKey(
  options?: Parameters<typeof client.network.routes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network', '/network/routes', keyArgs] as const
}

export function getNetworkRoutesQueryOptions(
  options?: Parameters<typeof client.network.routes.get>[0],
) {
  return {
    queryKey: getNetworkRoutesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.network.routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNetworkRoutes<
  TData = Extract<Awaited<ReturnType<typeof client.network.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.network.routes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.network.routes.get>>, { error: null }>['data'],
          ReturnType<typeof getNetworkRoutesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNetworkRoutesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.network.routes.get({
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

export function getNetworkInterfacesQueryKey() {
  return ['network', '/network/interfaces'] as const
}

export function getNetworkInterfacesQueryOptions(
  options?: Parameters<typeof client.network.interfaces.get>[0],
) {
  return {
    queryKey: getNetworkInterfacesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.network.interfaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.network.interfaces.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.network.interfaces.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworkInterfacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.interfaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNetworkInterfacesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.network.interfaces.get({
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

export function getTeleporterQueryKey() {
  return ['teleporter', '/teleporter'] as const
}

export function getTeleporterQueryOptions(options?: Parameters<typeof client.teleporter.get>[0]) {
  return {
    queryKey: getTeleporterQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teleporter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeleporter<
  TData = Extract<Awaited<ReturnType<typeof client.teleporter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teleporter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teleporter.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teleporter.get>>, { error: null }>['data'],
          ReturnType<typeof getTeleporterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teleporter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeleporterQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teleporter.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.teleporter.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.teleporter.post>[0]
            options?: Parameters<typeof client.teleporter.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.action.gravity.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.action.gravity.post>[0]
            options?: Parameters<typeof client.action.gravity.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.restartdns.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.action.restartdns.post>[0]
            options?: Parameters<typeof client.action.restartdns.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.flush.logs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.action.flush.logs.post>[0]
            options?: Parameters<typeof client.action.flush.logs.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.flush.arp.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.action.flush.arp.post>[0]
            options?: Parameters<typeof client.action.flush.arp.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getDhcpLeasesQueryOptions(options?: Parameters<typeof client.dhcp.leases.get>[0]) {
  return {
    queryKey: getDhcpLeasesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dhcp.leases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDhcpLeases<
  TData = Extract<Awaited<ReturnType<typeof client.dhcp.leases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dhcp.leases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dhcp.leases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dhcp.leases.get>>, { error: null }>['data'],
          ReturnType<typeof getDhcpLeasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dhcp.leases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDhcpLeasesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dhcp.leases.get({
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

export function getDeleteDhcpLeasesIpMutationKey() {
  return ['dhcp', '/dhcp/leases/{ip}', 'DELETE'] as const
}

export function getDeleteDhcpLeasesIpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dhcp.leases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dhcp.leases>[0]>) {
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
      const { data, error } = await client.dhcp.leases(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dhcp.leases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options?: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{domain}', toValue(params), keyArgs] as const
}

export function getSearchDomainQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options?: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchDomainQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSearchDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchDomainQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSearchDomainQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocsQueryKey() {
  return ['docs', '/docs'] as const
}

export function getDocsQueryOptions(options?: Parameters<typeof client.docs.get>[0]) {
  return {
    queryKey: getDocsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.docs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDocs<
  TData = Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
          ReturnType<typeof getDocsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.docs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.docs.get({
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

export function getPaddQueryKey(options?: Parameters<typeof client.padd.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['padd', '/padd', keyArgs] as const
}

export function getPaddQueryOptions(options?: Parameters<typeof client.padd.get>[0]) {
  return {
    queryKey: getPaddQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.padd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePadd<
  TData = Extract<Awaited<ReturnType<typeof client.padd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.padd.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.padd.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.padd.get>>, { error: null }>['data'],
          ReturnType<typeof getPaddQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.padd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaddQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.padd.get({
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
