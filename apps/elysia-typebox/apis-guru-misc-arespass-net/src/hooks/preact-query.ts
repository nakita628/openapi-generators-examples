import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getAboutKey() {
  return ['about'] as const
}

export function getEcKey() {
  return ['ec'] as const
}

export function getAboutQueryKey(options?: Parameters<typeof client.about.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['about', '/about', keyArgs] as const
}

export function getAboutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.get>>['error'], null>,
>(options?: Parameters<typeof client.about.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAboutQueryKey>
  >({
    queryKey: getAboutQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAbout<
  TData = Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAbout<
  TData = Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEcQueryKey(options: Parameters<typeof client.ec.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ec', '/ec', keyArgs] as const
}

export function getEcQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ec.get>>['error'], null>,
>(options: Parameters<typeof client.ec.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEcQueryKey>
  >({
    queryKey: getEcQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ec.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEc<
  TData = Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ec.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEcQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEc<
  TData = Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ec.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEcQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
