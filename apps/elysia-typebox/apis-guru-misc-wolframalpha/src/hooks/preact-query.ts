import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1CloudPluginQueryKey(
  options: Parameters<(typeof client.api.v1)['cloud-plugin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/cloud-plugin', keyArgs] as const
}

export function getApiV1CloudPluginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['cloud-plugin']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CloudPluginQueryKey>
  >({
    queryKey: getApiV1CloudPluginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cloud-plugin'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CloudPlugin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CloudPluginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['cloud-plugin']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1CloudPluginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CloudPlugin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cloud-plugin']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CloudPluginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['cloud-plugin']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1CloudPluginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LlmApiQueryKey(
  options: Parameters<(typeof client.api.v1)['llm-api']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/llm-api', keyArgs] as const
}

export function getApiV1LlmApiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api.v1)['llm-api']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LlmApiQueryKey>
  >({
    queryKey: getApiV1LlmApiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['llm-api'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LlmApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LlmApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['llm-api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LlmApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LlmApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['llm-api']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LlmApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['llm-api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LlmApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
