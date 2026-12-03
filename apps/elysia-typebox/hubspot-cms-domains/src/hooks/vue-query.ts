import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getCmsDomains202609QueryOptions(
  options?: Parameters<(typeof client.cms.domains)['2026-09']['get']>[0],
) {
  return {
    queryKey: getCmsDomains202609QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms.domains['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCmsDomains202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.domains)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.domains)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms.domains)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.cms.domains)['2026-09']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsDomains202609QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.domains)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCmsDomains202609QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms.domains['2026-09'].get({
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

export function getCmsDomains202609DomainIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms.domains)['2026-09']>[0]>,
) {
  return ['cms', '/cms/domains/2026-09/{domainId}', toValue(params)] as const
}

export function getCmsDomains202609DomainIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms.domains)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCmsDomains202609DomainIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms.domains['2026-09'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCmsDomains202609DomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms.domains)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsDomains202609DomainIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.domains)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCmsDomains202609DomainIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms.domains['2026-09'](toValue(params)).get({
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
