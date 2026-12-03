import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getStatusKey() {
  return ['status'] as const
}

export function getStatus200QueryKey() {
  return ['status', '/status/200'] as const
}

export function getStatus200QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['200']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['200']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['200']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['200']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus200QueryKey>
  >({
    queryKey: getStatus200QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['200'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus200<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['200']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['200']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['200']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus200QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['200']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus200QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus200<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['200']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['200']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['200']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus200QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['200']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus200QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus201QueryKey() {
  return ['status', '/status/201'] as const
}

export function getStatus201QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['201']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['201']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['201']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['201']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus201QueryKey>
  >({
    queryKey: getStatus201QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['201'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus201<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['201']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['201']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['201']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus201QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['201']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus201QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus201<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['201']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['201']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['201']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus201QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['201']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus201QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus202QueryKey() {
  return ['status', '/status/202'] as const
}

export function getStatus202QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['202']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['202']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['202']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['202']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus202QueryKey>
  >({
    queryKey: getStatus202QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['202'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus202<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['202']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['202']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['202']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus202QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['202']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus202QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus202<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['202']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['202']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['202']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus202QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['202']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus202QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus203QueryKey() {
  return ['status', '/status/203'] as const
}

export function getStatus203QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['203']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['203']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['203']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['203']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus203QueryKey>
  >({
    queryKey: getStatus203QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['203'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus203<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['203']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['203']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['203']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus203QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['203']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus203QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus203<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['203']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['203']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['203']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus203QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['203']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus203QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus204QueryKey() {
  return ['status', '/status/204'] as const
}

export function getStatus204QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['204']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['204']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['204']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['204']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus204QueryKey>
  >({
    queryKey: getStatus204QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['204'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus204<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['204']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['204']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['204']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus204QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['204']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus204QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus204<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['204']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['204']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['204']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus204QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['204']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus204QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus205QueryKey() {
  return ['status', '/status/205'] as const
}

export function getStatus205QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['205']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['205']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['205']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['205']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus205QueryKey>
  >({
    queryKey: getStatus205QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['205'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus205<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['205']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['205']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['205']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus205QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['205']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus205QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus205<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['205']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['205']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['205']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus205QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['205']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus205QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus206QueryKey() {
  return ['status', '/status/206'] as const
}

export function getStatus206QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['206']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['206']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['206']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['206']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus206QueryKey>
  >({
    queryKey: getStatus206QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['206'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus206<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['206']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['206']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['206']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus206QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['206']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus206QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus206<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['206']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['206']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['206']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus206QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['206']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus206QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus207QueryKey() {
  return ['status', '/status/207'] as const
}

export function getStatus207QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['207']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['207']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['207']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['207']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus207QueryKey>
  >({
    queryKey: getStatus207QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['207'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus207<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['207']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['207']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['207']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus207QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['207']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus207QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus207<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['207']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['207']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['207']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus207QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['207']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus207QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus208QueryKey() {
  return ['status', '/status/208'] as const
}

export function getStatus208QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['208']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['208']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['208']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['208']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus208QueryKey>
  >({
    queryKey: getStatus208QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['208'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus208<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['208']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['208']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['208']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus208QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['208']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus208QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus208<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['208']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['208']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['208']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus208QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['208']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus208QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus218QueryKey() {
  return ['status', '/status/218'] as const
}

export function getStatus218QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['218']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['218']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['218']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['218']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus218QueryKey>
  >({
    queryKey: getStatus218QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['218'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus218<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['218']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['218']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['218']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus218QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['218']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus218QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus218<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['218']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['218']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['218']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus218QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['218']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus218QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus226QueryKey() {
  return ['status', '/status/226'] as const
}

export function getStatus226QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['226']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['226']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['226']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['226']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus226QueryKey>
  >({
    queryKey: getStatus226QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['226'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus226<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['226']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['226']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['226']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus226QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['226']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus226QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus226<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['226']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['226']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['226']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus226QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['226']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus226QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus300QueryKey() {
  return ['status', '/status/300'] as const
}

export function getStatus300QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['300']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['300']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['300']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['300']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus300QueryKey>
  >({
    queryKey: getStatus300QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['300'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus300<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['300']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['300']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['300']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus300QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['300']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus300QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus300<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['300']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['300']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['300']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus300QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['300']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus300QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus301QueryKey() {
  return ['status', '/status/301'] as const
}

export function getStatus301QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['301']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['301']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['301']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['301']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus301QueryKey>
  >({
    queryKey: getStatus301QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['301'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus301<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['301']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['301']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['301']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus301QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['301']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus301QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus301<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['301']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['301']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['301']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus301QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['301']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus301QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus302QueryKey() {
  return ['status', '/status/302'] as const
}

export function getStatus302QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['302']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['302']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['302']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['302']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus302QueryKey>
  >({
    queryKey: getStatus302QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['302'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus302<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['302']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['302']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['302']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus302QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['302']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus302QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus302<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['302']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['302']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['302']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus302QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['302']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus302QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus303QueryKey() {
  return ['status', '/status/303'] as const
}

export function getStatus303QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['303']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['303']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['303']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['303']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus303QueryKey>
  >({
    queryKey: getStatus303QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['303'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus303<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['303']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['303']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['303']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus303QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['303']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus303QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus303<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['303']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['303']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['303']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus303QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['303']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus303QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus304QueryKey() {
  return ['status', '/status/304'] as const
}

export function getStatus304QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['304']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['304']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['304']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['304']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus304QueryKey>
  >({
    queryKey: getStatus304QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['304'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus304<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['304']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['304']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['304']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus304QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['304']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus304QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus304<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['304']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['304']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['304']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus304QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['304']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus304QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus305QueryKey() {
  return ['status', '/status/305'] as const
}

export function getStatus305QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['305']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['305']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['305']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['305']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus305QueryKey>
  >({
    queryKey: getStatus305QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['305'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus305<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['305']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['305']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['305']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus305QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['305']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus305QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus305<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['305']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['305']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['305']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus305QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['305']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus305QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus306QueryKey() {
  return ['status', '/status/306'] as const
}

export function getStatus306QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['306']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['306']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['306']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['306']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus306QueryKey>
  >({
    queryKey: getStatus306QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['306'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus306<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['306']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['306']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['306']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus306QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['306']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus306QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus306<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['306']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['306']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['306']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus306QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['306']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus306QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus307QueryKey() {
  return ['status', '/status/307'] as const
}

export function getStatus307QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['307']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['307']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['307']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['307']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus307QueryKey>
  >({
    queryKey: getStatus307QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['307'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus307<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['307']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['307']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['307']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus307QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['307']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus307QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus307<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['307']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['307']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['307']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus307QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['307']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus307QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus308QueryKey() {
  return ['status', '/status/308'] as const
}

export function getStatus308QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['308']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['308']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['308']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['308']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus308QueryKey>
  >({
    queryKey: getStatus308QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['308'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus308<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['308']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['308']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['308']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus308QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['308']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus308QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus308<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['308']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['308']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['308']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus308QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['308']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus308QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus400QueryKey() {
  return ['status', '/status/400'] as const
}

export function getStatus400QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['400']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['400']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['400']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['400']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus400QueryKey>
  >({
    queryKey: getStatus400QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['400'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus400<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['400']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['400']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['400']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus400QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['400']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus400QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus400<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['400']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['400']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['400']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus400QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['400']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus400QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus401QueryKey() {
  return ['status', '/status/401'] as const
}

export function getStatus401QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['401']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['401']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['401']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['401']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus401QueryKey>
  >({
    queryKey: getStatus401QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['401'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus401<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['401']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['401']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['401']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus401QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['401']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus401QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus401<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['401']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['401']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['401']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus401QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['401']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus401QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus402QueryKey() {
  return ['status', '/status/402'] as const
}

export function getStatus402QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['402']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['402']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['402']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['402']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus402QueryKey>
  >({
    queryKey: getStatus402QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['402'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus402<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['402']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['402']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['402']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus402QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['402']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus402QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus402<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['402']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['402']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['402']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus402QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['402']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus402QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus403QueryKey() {
  return ['status', '/status/403'] as const
}

export function getStatus403QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['403']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['403']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['403']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['403']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus403QueryKey>
  >({
    queryKey: getStatus403QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['403'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus403<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['403']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['403']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['403']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus403QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['403']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus403QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus403<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['403']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['403']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['403']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus403QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['403']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus403QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus404QueryKey() {
  return ['status', '/status/404'] as const
}

export function getStatus404QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['404']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['404']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['404']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['404']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus404QueryKey>
  >({
    queryKey: getStatus404QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['404'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus404<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['404']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['404']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['404']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus404QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['404']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus404QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus404<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['404']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['404']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['404']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus404QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['404']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus404QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus405QueryKey() {
  return ['status', '/status/405'] as const
}

export function getStatus405QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['405']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['405']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['405']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['405']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus405QueryKey>
  >({
    queryKey: getStatus405QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['405'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus405<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['405']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['405']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['405']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus405QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['405']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus405QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus405<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['405']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['405']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['405']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus405QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['405']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus405QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus406QueryKey() {
  return ['status', '/status/406'] as const
}

export function getStatus406QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['406']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['406']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['406']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['406']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus406QueryKey>
  >({
    queryKey: getStatus406QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['406'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus406<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['406']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['406']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['406']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus406QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['406']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus406QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus406<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['406']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['406']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['406']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus406QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['406']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus406QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus407QueryKey() {
  return ['status', '/status/407'] as const
}

export function getStatus407QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['407']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['407']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['407']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['407']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus407QueryKey>
  >({
    queryKey: getStatus407QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['407'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus407<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['407']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['407']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['407']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus407QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['407']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus407QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus407<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['407']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['407']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['407']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus407QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['407']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus407QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus408QueryKey() {
  return ['status', '/status/408'] as const
}

export function getStatus408QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['408']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['408']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['408']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['408']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus408QueryKey>
  >({
    queryKey: getStatus408QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['408'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus408<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['408']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['408']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['408']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus408QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['408']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus408QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus408<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['408']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['408']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['408']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus408QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['408']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus408QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus409QueryKey() {
  return ['status', '/status/409'] as const
}

export function getStatus409QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['409']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['409']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['409']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['409']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus409QueryKey>
  >({
    queryKey: getStatus409QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['409'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus409<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['409']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['409']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['409']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus409QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['409']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus409QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus409<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['409']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['409']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['409']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus409QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['409']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus409QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus410QueryKey() {
  return ['status', '/status/410'] as const
}

export function getStatus410QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['410']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['410']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['410']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['410']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus410QueryKey>
  >({
    queryKey: getStatus410QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['410'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus410<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['410']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['410']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['410']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus410QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['410']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus410QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus410<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['410']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['410']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['410']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus410QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['410']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus410QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus411QueryKey() {
  return ['status', '/status/411'] as const
}

export function getStatus411QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['411']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['411']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['411']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['411']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus411QueryKey>
  >({
    queryKey: getStatus411QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['411'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus411<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['411']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['411']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['411']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus411QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['411']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus411QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus411<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['411']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['411']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['411']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus411QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['411']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus411QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus412QueryKey() {
  return ['status', '/status/412'] as const
}

export function getStatus412QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['412']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['412']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['412']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['412']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus412QueryKey>
  >({
    queryKey: getStatus412QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['412'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus412<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['412']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['412']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['412']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus412QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['412']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus412QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus412<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['412']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['412']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['412']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus412QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['412']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus412QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus413QueryKey() {
  return ['status', '/status/413'] as const
}

export function getStatus413QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['413']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['413']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['413']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['413']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus413QueryKey>
  >({
    queryKey: getStatus413QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['413'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus413<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['413']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['413']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['413']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus413QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['413']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus413QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus413<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['413']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['413']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['413']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus413QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['413']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus413QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus414QueryKey() {
  return ['status', '/status/414'] as const
}

export function getStatus414QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['414']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['414']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['414']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['414']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus414QueryKey>
  >({
    queryKey: getStatus414QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['414'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus414<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['414']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['414']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['414']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus414QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['414']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus414QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus414<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['414']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['414']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['414']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus414QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['414']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus414QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus415QueryKey() {
  return ['status', '/status/415'] as const
}

export function getStatus415QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['415']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['415']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['415']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['415']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus415QueryKey>
  >({
    queryKey: getStatus415QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['415'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus415<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['415']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['415']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['415']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus415QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['415']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus415QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus415<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['415']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['415']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['415']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus415QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['415']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus415QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus416QueryKey() {
  return ['status', '/status/416'] as const
}

export function getStatus416QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['416']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['416']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['416']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['416']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus416QueryKey>
  >({
    queryKey: getStatus416QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['416'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus416<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['416']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['416']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['416']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus416QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['416']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus416QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus416<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['416']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['416']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['416']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus416QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['416']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus416QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus417QueryKey() {
  return ['status', '/status/417'] as const
}

export function getStatus417QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['417']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['417']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['417']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['417']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus417QueryKey>
  >({
    queryKey: getStatus417QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['417'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus417<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['417']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['417']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['417']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus417QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['417']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus417QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus417<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['417']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['417']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['417']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus417QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['417']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus417QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus418QueryKey() {
  return ['status', '/status/418'] as const
}

export function getStatus418QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['418']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['418']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['418']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['418']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus418QueryKey>
  >({
    queryKey: getStatus418QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['418'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus418<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['418']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['418']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['418']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus418QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['418']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus418QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus418<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['418']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['418']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['418']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus418QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['418']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus418QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus419QueryKey() {
  return ['status', '/status/419'] as const
}

export function getStatus419QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['419']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['419']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['419']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['419']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus419QueryKey>
  >({
    queryKey: getStatus419QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['419'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus419<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['419']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['419']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['419']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus419QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['419']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus419QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus419<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['419']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['419']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['419']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus419QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['419']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus419QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus420QueryKey() {
  return ['status', '/status/420'] as const
}

export function getStatus420QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['420']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['420']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['420']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['420']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus420QueryKey>
  >({
    queryKey: getStatus420QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['420'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus420<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['420']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['420']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['420']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus420QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['420']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus420QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus420<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['420']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['420']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['420']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus420QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['420']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus420QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus421QueryKey() {
  return ['status', '/status/421'] as const
}

export function getStatus421QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['421']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['421']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['421']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['421']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus421QueryKey>
  >({
    queryKey: getStatus421QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['421'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus421<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['421']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['421']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['421']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus421QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['421']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus421QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus421<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['421']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['421']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['421']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus421QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['421']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus421QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus422QueryKey() {
  return ['status', '/status/422'] as const
}

export function getStatus422QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['422']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['422']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['422']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['422']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus422QueryKey>
  >({
    queryKey: getStatus422QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['422'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus422<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['422']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['422']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['422']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus422QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['422']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus422QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus422<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['422']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['422']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['422']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus422QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['422']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus422QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus423QueryKey() {
  return ['status', '/status/423'] as const
}

export function getStatus423QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['423']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['423']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['423']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['423']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus423QueryKey>
  >({
    queryKey: getStatus423QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['423'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus423<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['423']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['423']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['423']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus423QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['423']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus423QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus423<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['423']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['423']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['423']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus423QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['423']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus423QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus424QueryKey() {
  return ['status', '/status/424'] as const
}

export function getStatus424QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['424']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['424']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['424']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['424']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus424QueryKey>
  >({
    queryKey: getStatus424QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['424'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus424<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['424']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['424']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['424']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus424QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['424']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus424QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus424<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['424']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['424']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['424']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus424QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['424']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus424QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus425QueryKey() {
  return ['status', '/status/425'] as const
}

export function getStatus425QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['425']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['425']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['425']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['425']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus425QueryKey>
  >({
    queryKey: getStatus425QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['425'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus425<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['425']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['425']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['425']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus425QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['425']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus425QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus425<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['425']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['425']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['425']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus425QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['425']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus425QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus426QueryKey() {
  return ['status', '/status/426'] as const
}

export function getStatus426QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['426']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['426']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['426']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['426']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus426QueryKey>
  >({
    queryKey: getStatus426QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['426'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus426<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['426']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['426']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['426']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus426QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['426']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus426QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus426<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['426']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['426']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['426']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus426QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['426']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus426QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus428QueryKey() {
  return ['status', '/status/428'] as const
}

export function getStatus428QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['428']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['428']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['428']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['428']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus428QueryKey>
  >({
    queryKey: getStatus428QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['428'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus428<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['428']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['428']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['428']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus428QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['428']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus428QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus428<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['428']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['428']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['428']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus428QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['428']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus428QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus429QueryKey() {
  return ['status', '/status/429'] as const
}

export function getStatus429QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['429']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['429']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['429']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['429']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus429QueryKey>
  >({
    queryKey: getStatus429QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['429'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus429<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['429']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['429']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['429']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus429QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['429']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus429QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus429<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['429']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['429']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['429']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus429QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['429']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus429QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus430QueryKey() {
  return ['status', '/status/430'] as const
}

export function getStatus430QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['430']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['430']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['430']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['430']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus430QueryKey>
  >({
    queryKey: getStatus430QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['430'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus430<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['430']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['430']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['430']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus430QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['430']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus430QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus430<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['430']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['430']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['430']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus430QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['430']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus430QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus431QueryKey() {
  return ['status', '/status/431'] as const
}

export function getStatus431QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['431']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['431']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['431']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['431']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus431QueryKey>
  >({
    queryKey: getStatus431QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['431'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus431<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['431']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['431']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['431']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus431QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['431']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus431QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus431<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['431']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['431']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['431']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus431QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['431']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus431QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus440QueryKey() {
  return ['status', '/status/440'] as const
}

export function getStatus440QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['440']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['440']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['440']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['440']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus440QueryKey>
  >({
    queryKey: getStatus440QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['440'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus440<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['440']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['440']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['440']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus440QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['440']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus440QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus440<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['440']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['440']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['440']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus440QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['440']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus440QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus444QueryKey() {
  return ['status', '/status/444'] as const
}

export function getStatus444QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['444']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['444']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['444']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['444']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus444QueryKey>
  >({
    queryKey: getStatus444QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['444'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus444<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['444']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['444']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['444']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus444QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['444']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus444QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus444<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['444']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['444']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['444']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus444QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['444']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus444QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus449QueryKey() {
  return ['status', '/status/449'] as const
}

export function getStatus449QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['449']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['449']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['449']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['449']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus449QueryKey>
  >({
    queryKey: getStatus449QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['449'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus449<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['449']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['449']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['449']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus449QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['449']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus449QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus449<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['449']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['449']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['449']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus449QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['449']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus449QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus450QueryKey() {
  return ['status', '/status/450'] as const
}

export function getStatus450QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['450']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['450']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['450']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['450']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus450QueryKey>
  >({
    queryKey: getStatus450QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['450'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus450<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['450']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['450']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['450']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus450QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['450']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus450QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus450<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['450']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['450']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['450']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus450QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['450']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus450QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus451QueryKey() {
  return ['status', '/status/451'] as const
}

export function getStatus451QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['451']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['451']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['451']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['451']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus451QueryKey>
  >({
    queryKey: getStatus451QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['451'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus451<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['451']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['451']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['451']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus451QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['451']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus451QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus451<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['451']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['451']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['451']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus451QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['451']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus451QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus494QueryKey() {
  return ['status', '/status/494'] as const
}

export function getStatus494QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['494']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['494']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['494']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['494']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus494QueryKey>
  >({
    queryKey: getStatus494QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['494'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus494<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['494']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['494']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['494']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus494QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['494']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus494QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus494<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['494']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['494']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['494']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus494QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['494']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus494QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus495QueryKey() {
  return ['status', '/status/495'] as const
}

export function getStatus495QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['495']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['495']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['495']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['495']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus495QueryKey>
  >({
    queryKey: getStatus495QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['495'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus495<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['495']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['495']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['495']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus495QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['495']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus495QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus495<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['495']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['495']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['495']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus495QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['495']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus495QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus496QueryKey() {
  return ['status', '/status/496'] as const
}

export function getStatus496QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['496']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['496']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['496']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['496']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus496QueryKey>
  >({
    queryKey: getStatus496QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['496'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus496<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['496']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['496']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['496']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus496QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['496']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus496QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus496<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['496']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['496']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['496']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus496QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['496']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus496QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus497QueryKey() {
  return ['status', '/status/497'] as const
}

export function getStatus497QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['497']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['497']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['497']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['497']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus497QueryKey>
  >({
    queryKey: getStatus497QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['497'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus497<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['497']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['497']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['497']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus497QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['497']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus497QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus497<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['497']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['497']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['497']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus497QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['497']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus497QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus498QueryKey() {
  return ['status', '/status/498'] as const
}

export function getStatus498QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['498']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['498']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['498']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['498']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus498QueryKey>
  >({
    queryKey: getStatus498QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['498'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus498<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['498']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['498']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['498']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus498QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['498']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus498QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus498<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['498']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['498']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['498']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus498QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['498']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus498QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus499QueryKey() {
  return ['status', '/status/499'] as const
}

export function getStatus499QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['499']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['499']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['499']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['499']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus499QueryKey>
  >({
    queryKey: getStatus499QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['499'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus499<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['499']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['499']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['499']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus499QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['499']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus499QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus499<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['499']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['499']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['499']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus499QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['499']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus499QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus500QueryKey() {
  return ['status', '/status/500'] as const
}

export function getStatus500QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['500']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['500']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['500']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['500']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus500QueryKey>
  >({
    queryKey: getStatus500QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['500'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus500<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['500']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['500']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['500']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus500QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['500']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus500QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus500<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['500']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['500']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['500']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus500QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['500']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus500QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus501QueryKey() {
  return ['status', '/status/501'] as const
}

export function getStatus501QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['501']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['501']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['501']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['501']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus501QueryKey>
  >({
    queryKey: getStatus501QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['501'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus501<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['501']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['501']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['501']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus501QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['501']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus501QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus501<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['501']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['501']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['501']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus501QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['501']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus501QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus502QueryKey() {
  return ['status', '/status/502'] as const
}

export function getStatus502QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['502']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['502']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['502']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['502']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus502QueryKey>
  >({
    queryKey: getStatus502QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['502'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus502<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['502']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['502']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['502']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus502QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['502']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus502QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus502<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['502']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['502']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['502']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus502QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['502']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus502QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus503QueryKey() {
  return ['status', '/status/503'] as const
}

export function getStatus503QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['503']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['503']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['503']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['503']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus503QueryKey>
  >({
    queryKey: getStatus503QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['503'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus503<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['503']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['503']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['503']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus503QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['503']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus503QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus503<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['503']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['503']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['503']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus503QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['503']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus503QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus504QueryKey() {
  return ['status', '/status/504'] as const
}

export function getStatus504QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['504']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['504']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['504']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['504']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus504QueryKey>
  >({
    queryKey: getStatus504QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['504'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus504<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['504']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['504']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['504']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus504QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['504']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus504QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus504<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['504']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['504']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['504']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus504QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['504']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus504QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus505QueryKey() {
  return ['status', '/status/505'] as const
}

export function getStatus505QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['505']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['505']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['505']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['505']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus505QueryKey>
  >({
    queryKey: getStatus505QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['505'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus505<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['505']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['505']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['505']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus505QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['505']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus505QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus505<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['505']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['505']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['505']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus505QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['505']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus505QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus506QueryKey() {
  return ['status', '/status/506'] as const
}

export function getStatus506QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['506']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['506']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['506']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['506']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus506QueryKey>
  >({
    queryKey: getStatus506QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['506'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus506<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['506']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['506']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['506']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus506QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['506']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus506QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus506<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['506']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['506']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['506']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus506QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['506']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus506QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus507QueryKey() {
  return ['status', '/status/507'] as const
}

export function getStatus507QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['507']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['507']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['507']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['507']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus507QueryKey>
  >({
    queryKey: getStatus507QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['507'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus507<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['507']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['507']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['507']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus507QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['507']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus507QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus507<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['507']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['507']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['507']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus507QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['507']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus507QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus508QueryKey() {
  return ['status', '/status/508'] as const
}

export function getStatus508QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['508']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['508']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['508']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['508']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus508QueryKey>
  >({
    queryKey: getStatus508QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['508'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus508<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['508']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['508']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['508']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus508QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['508']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus508QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus508<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['508']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['508']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['508']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus508QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['508']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus508QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus509QueryKey() {
  return ['status', '/status/509'] as const
}

export function getStatus509QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['509']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['509']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['509']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['509']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus509QueryKey>
  >({
    queryKey: getStatus509QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['509'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus509<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['509']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['509']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['509']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus509QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['509']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus509QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus509<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['509']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['509']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['509']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus509QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['509']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus509QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus510QueryKey() {
  return ['status', '/status/510'] as const
}

export function getStatus510QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['510']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['510']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['510']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['510']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus510QueryKey>
  >({
    queryKey: getStatus510QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['510'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus510<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['510']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['510']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['510']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus510QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['510']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus510QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus510<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['510']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['510']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['510']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus510QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['510']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus510QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus511QueryKey() {
  return ['status', '/status/511'] as const
}

export function getStatus511QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['511']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['511']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['511']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['511']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus511QueryKey>
  >({
    queryKey: getStatus511QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['511'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus511<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['511']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['511']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['511']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus511QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['511']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus511QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus511<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['511']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['511']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['511']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus511QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['511']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus511QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus520QueryKey() {
  return ['status', '/status/520'] as const
}

export function getStatus520QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['520']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['520']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['520']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['520']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus520QueryKey>
  >({
    queryKey: getStatus520QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['520'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus520<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['520']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['520']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['520']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus520QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['520']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus520QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus520<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['520']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['520']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['520']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus520QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['520']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus520QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus512QueryKey() {
  return ['status', '/status/512'] as const
}

export function getStatus512QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['512']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['512']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['512']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['512']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus512QueryKey>
  >({
    queryKey: getStatus512QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['512'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus512<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['512']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['512']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['512']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus512QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['512']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus512QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus512<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['512']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['512']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['512']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus512QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['512']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus512QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus522QueryKey() {
  return ['status', '/status/522'] as const
}

export function getStatus522QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['522']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['522']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['522']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['522']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus522QueryKey>
  >({
    queryKey: getStatus522QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['522'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus522<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['522']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['522']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['522']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus522QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['522']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus522QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus522<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['522']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['522']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['522']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus522QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['522']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus522QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus523QueryKey() {
  return ['status', '/status/523'] as const
}

export function getStatus523QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['523']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['523']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['523']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['523']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus523QueryKey>
  >({
    queryKey: getStatus523QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['523'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus523<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['523']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['523']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['523']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus523QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['523']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus523QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus523<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['523']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['523']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['523']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus523QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['523']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus523QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus524QueryKey() {
  return ['status', '/status/524'] as const
}

export function getStatus524QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['524']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['524']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['524']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['524']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus524QueryKey>
  >({
    queryKey: getStatus524QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['524'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus524<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['524']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['524']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['524']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus524QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['524']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus524QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus524<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['524']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['524']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['524']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus524QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['524']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus524QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus525QueryKey() {
  return ['status', '/status/525'] as const
}

export function getStatus525QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['525']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['525']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['525']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['525']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus525QueryKey>
  >({
    queryKey: getStatus525QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['525'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus525<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['525']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['525']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['525']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus525QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['525']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus525QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus525<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['525']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['525']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['525']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus525QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['525']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus525QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus526QueryKey() {
  return ['status', '/status/526'] as const
}

export function getStatus526QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['526']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['526']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['526']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['526']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus526QueryKey>
  >({
    queryKey: getStatus526QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['526'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus526<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['526']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['526']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['526']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus526QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['526']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus526QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus526<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['526']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['526']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['526']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus526QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['526']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus526QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus527QueryKey() {
  return ['status', '/status/527'] as const
}

export function getStatus527QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['527']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['527']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['527']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['527']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus527QueryKey>
  >({
    queryKey: getStatus527QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['527'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus527<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['527']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['527']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['527']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus527QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['527']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus527QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus527<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['527']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['527']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['527']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus527QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['527']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus527QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus529QueryKey() {
  return ['status', '/status/529'] as const
}

export function getStatus529QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['529']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['529']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['529']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['529']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus529QueryKey>
  >({
    queryKey: getStatus529QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['529'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus529<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['529']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['529']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['529']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus529QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['529']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus529QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus529<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['529']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['529']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['529']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus529QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['529']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus529QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus530QueryKey() {
  return ['status', '/status/530'] as const
}

export function getStatus530QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['530']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['530']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['530']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['530']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus530QueryKey>
  >({
    queryKey: getStatus530QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['530'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus530<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['530']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['530']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['530']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus530QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['530']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus530QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus530<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['530']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['530']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['530']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus530QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['530']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus530QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus598QueryKey() {
  return ['status', '/status/598'] as const
}

export function getStatus598QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['598']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['598']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['598']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['598']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus598QueryKey>
  >({
    queryKey: getStatus598QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['598'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus598<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['598']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['598']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['598']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus598QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['598']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus598QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus598<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['598']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['598']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['598']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus598QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['598']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus598QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus100QueryKey() {
  return ['status', '/status/100'] as const
}

export function getStatus100QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['100']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['100']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['100']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['100']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus100QueryKey>
  >({
    queryKey: getStatus100QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['100'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus100<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['100']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['100']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['100']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus100QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['100']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus100QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus100<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['100']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['100']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['100']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus100QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['100']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus100QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus101QueryKey() {
  return ['status', '/status/101'] as const
}

export function getStatus101QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['101']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['101']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['101']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['101']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus101QueryKey>
  >({
    queryKey: getStatus101QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['101'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus101<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['101']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['101']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['101']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus101QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['101']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus101QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus101<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['101']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['101']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['101']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus101QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['101']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus101QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus102QueryKey() {
  return ['status', '/status/102'] as const
}

export function getStatus102QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['102']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['102']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['102']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['102']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus102QueryKey>
  >({
    queryKey: getStatus102QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['102'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus102<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['102']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['102']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['102']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus102QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['102']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus102QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus102<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['102']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['102']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['102']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus102QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['102']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus102QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus103QueryKey() {
  return ['status', '/status/103'] as const
}

export function getStatus103QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['103']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['103']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['103']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['103']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus103QueryKey>
  >({
    queryKey: getStatus103QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['103'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus103<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['103']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['103']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['103']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus103QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['103']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus103QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus103<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['103']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['103']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['103']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus103QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['103']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus103QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
