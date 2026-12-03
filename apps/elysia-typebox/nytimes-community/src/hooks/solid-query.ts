import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getUserContentKey() {
  return ['user-content'] as const
}

export function getUserContentByDateJsonQueryKey(
  options?: Parameters<(typeof client)['user-content']['by-date.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user-content', '/user-content/by-date.json', keyArgs] as const
}

export function getUserContentByDateJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['by-date.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['by-date.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['user-content']['by-date.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['user-content']['by-date.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserContentByDateJsonQueryKey>
  >({
    queryKey: getUserContentByDateJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-content']['by-date.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserContentByDateJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['by-date.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['by-date.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['by-date.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserContentByDateJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-content']['by-date.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserContentByDateJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserContentRecentJsonQueryKey() {
  return ['user-content', '/user-content/recent.json'] as const
}

export function getUserContentRecentJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['recent.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['recent.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['user-content']['recent.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['user-content']['recent.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserContentRecentJsonQueryKey>
  >({
    queryKey: getUserContentRecentJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-content']['recent.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserContentRecentJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['recent.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['recent.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['recent.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserContentRecentJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-content']['recent.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserContentRecentJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserContentUrlJsonQueryKey(
  options?: Parameters<(typeof client)['user-content']['url.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user-content', '/user-content/url.json', keyArgs] as const
}

export function getUserContentUrlJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['url.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['url.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['user-content']['url.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['user-content']['url.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserContentUrlJsonQueryKey>
  >({
    queryKey: getUserContentUrlJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-content']['url.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserContentUrlJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['url.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['url.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['url.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserContentUrlJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-content']['url.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserContentUrlJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserContentUserJsonQueryKey(
  options?: Parameters<(typeof client)['user-content']['user.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user-content', '/user-content/user.json', keyArgs] as const
}

export function getUserContentUserJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['user.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['user.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['user-content']['user.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['user-content']['user.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserContentUserJsonQueryKey>
  >({
    queryKey: getUserContentUserJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-content']['user.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserContentUserJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['user.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['user.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['user.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserContentUserJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-content']['user.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserContentUserJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
