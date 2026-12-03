import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getAccountInfoKey() {
  return ['account-info'] as const
}

export function getAccountInfo202609ActivityAuditLogsQueryKey(
  options?: Parameters<
    (typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account-info', '/account-info/2026-09/activity/audit-logs', keyArgs] as const
}

export function getAccountInfo202609ActivityAuditLogsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInfo202609ActivityAuditLogsQueryKey>
  >({
    queryKey: getAccountInfo202609ActivityAuditLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account-info']['2026-09'].activity['audit-logs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInfo202609ActivityAuditLogs<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInfo202609ActivityAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountInfo202609ActivityAuditLogsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountInfo202609ActivityAuditLogs<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInfo202609ActivityAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountInfo202609ActivityAuditLogsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountInfo202609ActivityLoginQueryKey(
  options?: Parameters<(typeof client)['account-info']['2026-09']['activity']['login']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account-info', '/account-info/2026-09/activity/login', keyArgs] as const
}

export function getAccountInfo202609ActivityLoginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['activity']['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['login']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['account-info']['2026-09']['activity']['login']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-info']['2026-09']['activity']['login']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInfo202609ActivityLoginQueryKey>
  >({
    queryKey: getAccountInfo202609ActivityLoginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account-info']['2026-09'].activity.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInfo202609ActivityLogin<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['activity']['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['login']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['account-info']['2026-09']['activity']['login']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInfo202609ActivityLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account-info']['2026-09']['activity']['login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountInfo202609ActivityLoginQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountInfo202609ActivityLogin<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['activity']['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['login']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['account-info']['2026-09']['activity']['login']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInfo202609ActivityLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account-info']['2026-09']['activity']['login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountInfo202609ActivityLoginQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountInfo202609ActivitySecurityQueryKey(
  options?: Parameters<
    (typeof client)['account-info']['2026-09']['activity']['security']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account-info', '/account-info/2026-09/activity/security', keyArgs] as const
}

export function getAccountInfo202609ActivitySecurityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['activity']['security']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['security']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['account-info']['2026-09']['activity']['security']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['account-info']['2026-09']['activity']['security']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInfo202609ActivitySecurityQueryKey>
  >({
    queryKey: getAccountInfo202609ActivitySecurityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account-info']['2026-09'].activity.security.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountInfo202609ActivitySecurity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['activity']['security']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['security']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['account-info']['2026-09']['activity']['security']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInfo202609ActivitySecurityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['account-info']['2026-09']['activity']['security']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountInfo202609ActivitySecurityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountInfo202609ActivitySecurity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['activity']['security']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['account-info']['2026-09']['activity']['security']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['account-info']['2026-09']['activity']['security']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountInfo202609ActivitySecurityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['account-info']['2026-09']['activity']['security']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountInfo202609ActivitySecurityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
