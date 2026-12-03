import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createAccountInfo202609ActivityAuditLogs<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInfo202609ActivityAuditLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['account-info']['2026-09']['activity']['audit-logs']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInfo202609ActivityAuditLogsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountInfo202609ActivityLogin<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['account-info']['2026-09']['activity']['login']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInfo202609ActivityLoginQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account-info']['2026-09']['activity']['login']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInfo202609ActivityLoginQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountInfo202609ActivitySecurity<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['account-info']['2026-09']['activity']['security']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInfo202609ActivitySecurityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['account-info']['2026-09']['activity']['security']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInfo202609ActivitySecurityQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
