import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getAdvancedKey() {
  return ['advanced'] as const
}

export function getBasicKey() {
  return ['basic'] as const
}

export function getStandardKey() {
  return ['standard'] as const
}

export function getAdvancedAsyncFormatQueryKey(
  params: Parameters<typeof client.advanced.async>[0],
  options: Parameters<ReturnType<typeof client.advanced.async>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advanced', '/advanced/async/{format}', params, keyArgs] as const
}

export function getAdvancedAsyncFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.advanced.async>[0],
  options: Parameters<ReturnType<typeof client.advanced.async>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdvancedAsyncFormatQueryKey>
  >({
    queryKey: getAdvancedAsyncFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.advanced
        .async(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdvancedAsyncFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.advanced.async>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdvancedAsyncFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.advanced.async>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdvancedAsyncFormatQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdvancedAsyncFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.advanced.async>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdvancedAsyncFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.advanced.async>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdvancedAsyncFormatQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdvancedFormatQueryKey(
  params: Parameters<typeof client.advanced>[0],
  options: Parameters<ReturnType<typeof client.advanced>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advanced', '/advanced/{format}', params, keyArgs] as const
}

export function getAdvancedFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.advanced>[0],
  options: Parameters<ReturnType<typeof client.advanced>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdvancedFormatQueryKey>
  >({
    queryKey: getAdvancedFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .advanced(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdvancedFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.advanced>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdvancedFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.advanced>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdvancedFormatQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdvancedFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.advanced>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdvancedFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.advanced>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdvancedFormatQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBasicFormatQueryKey(
  params: Parameters<typeof client.basic>[0],
  options: Parameters<ReturnType<typeof client.basic>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['basic', '/basic/{format}', params, keyArgs] as const
}

export function getBasicFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.basic>[0],
  options: Parameters<ReturnType<typeof client.basic>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBasicFormatQueryKey>
  >({
    queryKey: getBasicFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .basic(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBasicFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.basic>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBasicFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.basic>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBasicFormatQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBasicFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.basic>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBasicFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.basic>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBasicFormatQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStandardFormatQueryKey(
  params: Parameters<typeof client.standard>[0],
  options: Parameters<ReturnType<typeof client.standard>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['standard', '/standard/{format}', params, keyArgs] as const
}

export function getStandardFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.standard>[0],
  options: Parameters<ReturnType<typeof client.standard>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStandardFormatQueryKey>
  >({
    queryKey: getStandardFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .standard(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStandardFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.standard>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStandardFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.standard>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStandardFormatQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStandardFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.standard>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStandardFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.standard>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStandardFormatQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
