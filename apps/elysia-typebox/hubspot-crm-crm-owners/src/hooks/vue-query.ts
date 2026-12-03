import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmOwners202609QueryKey(
  options?: Parameters<(typeof client.crm.owners)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/owners/2026-09', keyArgs] as const
}

export function getCrmOwners202609QueryOptions(
  options?: Parameters<(typeof client.crm.owners)['2026-09']['get']>[0],
) {
  return {
    queryKey: getCrmOwners202609QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.owners['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmOwners202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.owners)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.owners)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.owners)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.crm.owners)['2026-09']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmOwners202609QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.owners)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmOwners202609QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.owners['2026-09'].get({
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

export function getCrmOwners202609OwnerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.owners)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.owners)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/owners/2026-09/{ownerId}', toValue(params), keyArgs] as const
}

export function getCrmOwners202609OwnerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.owners)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.owners)['2026-09']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmOwners202609OwnerIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.owners['2026-09'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmOwners202609OwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.owners)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.owners)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.owners)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.owners)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.owners)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmOwners202609OwnerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.owners)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmOwners202609OwnerIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.owners['2026-09'](toValue(params)).get({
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
