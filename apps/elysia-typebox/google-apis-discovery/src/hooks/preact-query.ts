import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getApisQueryKey(options?: Parameters<typeof client.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis', keyArgs] as const
}

export function getApisQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisQueryKey>
  >({
    queryKey: getApisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApis<
  TData = Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApis<
  TData = Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisApiVersionRestQueryKey(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>>[0],
) {
  return ['apis', '/apis/{api}/{version}/rest', params, params2] as const
}

export function getApisApiVersionRestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiVersionRestQueryKey>
  >({
    queryKey: getApisApiVersionRestQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)(params2)
        .rest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiVersionRest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiVersionRestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiVersionRestQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiVersionRest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiVersionRestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiVersionRestQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
