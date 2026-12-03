import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getCmsDomains202609QueryKey(
  options?: Parameters<(typeof client.cms.domains)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/domains/2026-09', keyArgs] as const
}

export function getCmsDomains202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.domains)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.domains)['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.domains)['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.domains)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsDomains202609QueryKey>
  >({
    queryKey: getCmsDomains202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.domains['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCmsDomains202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.domains)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.domains)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms.domains)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCmsDomains202609QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.domains)['2026-09']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCmsDomains202609QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCmsDomains202609DomainIdQueryKey(
  params: Parameters<(typeof client.cms.domains)['2026-09']>[0],
) {
  return ['cms', '/cms/domains/2026-09/{domainId}', params] as const
}

export function getCmsDomains202609DomainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.domains)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsDomains202609DomainIdQueryKey>
  >({
    queryKey: getCmsDomains202609DomainIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.domains['2026-09'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCmsDomains202609DomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.cms.domains)['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCmsDomains202609DomainIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCmsDomains202609DomainIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
