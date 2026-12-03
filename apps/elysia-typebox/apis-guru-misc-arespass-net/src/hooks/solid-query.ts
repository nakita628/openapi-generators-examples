import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createAbout<
  TData = Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAboutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAboutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createEc<
  TData = Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ec.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEcQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ec.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEcQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
