import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiGetProfileQueryKey(
  options?: Parameters<typeof client.api.get_profile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/get_profile', keyArgs] as const
}

export function getApiGetProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.get_profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get_profile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.get_profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.get_profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGetProfileQueryKey>
  >({
    queryKey: getApiGetProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.get_profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiGetProfile<
  TData = Extract<Awaited<ReturnType<typeof client.api.get_profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get_profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.get_profile.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiGetProfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get_profile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGetProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiRequestTokenQueryKey(
  options?: Parameters<typeof client.api.request_token.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/request_token', keyArgs] as const
}

export function getApiRequestTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.request_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.request_token.get>>['error'], null>,
>(options?: Parameters<typeof client.api.request_token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.request_token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRequestTokenQueryKey>
  >({
    queryKey: getApiRequestTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.request_token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiRequestToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.request_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.request_token.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.request_token.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRequestTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.request_token.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRequestTokenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
