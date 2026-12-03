import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getUserContentByDateJsonQueryOptions(
  options?: Parameters<(typeof client)['user-content']['by-date.json']['get']>[0],
) {
  return {
    queryKey: getUserContentByDateJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['user-content']['by-date.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserContentByDateJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['by-date.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['by-date.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['by-date.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['by-date.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserContentByDateJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-content']['by-date.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserContentByDateJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['user-content']['by-date.json'].get({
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

export function getUserContentRecentJsonQueryKey() {
  return ['user-content', '/user-content/recent.json'] as const
}

export function getUserContentRecentJsonQueryOptions(
  options?: Parameters<(typeof client)['user-content']['recent.json']['get']>[0],
) {
  return {
    queryKey: getUserContentRecentJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['user-content']['recent.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserContentRecentJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['recent.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['recent.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['recent.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['recent.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserContentRecentJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-content']['recent.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserContentRecentJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['user-content']['recent.json'].get({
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

export function getUserContentUrlJsonQueryKey(
  options?: Parameters<(typeof client)['user-content']['url.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user-content', '/user-content/url.json', keyArgs] as const
}

export function getUserContentUrlJsonQueryOptions(
  options?: Parameters<(typeof client)['user-content']['url.json']['get']>[0],
) {
  return {
    queryKey: getUserContentUrlJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['user-content']['url.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserContentUrlJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['url.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['url.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['url.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['url.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserContentUrlJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-content']['url.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserContentUrlJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['user-content']['url.json'].get({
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

export function getUserContentUserJsonQueryKey(
  options?: Parameters<(typeof client)['user-content']['user.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user-content', '/user-content/user.json', keyArgs] as const
}

export function getUserContentUserJsonQueryOptions(
  options?: Parameters<(typeof client)['user-content']['user.json']['get']>[0],
) {
  return {
    queryKey: getUserContentUserJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['user-content']['user.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserContentUserJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-content']['user.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['user-content']['user.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['user.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['user-content']['user.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserContentUserJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-content']['user.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserContentUserJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['user-content']['user.json'].get({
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
