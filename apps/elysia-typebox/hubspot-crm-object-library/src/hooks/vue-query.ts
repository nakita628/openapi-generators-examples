import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmObjectLibrary202609EnablementQueryKey() {
  return ['crm', '/crm/object-library/2026-09/enablement'] as const
}

export function getCrmObjectLibrary202609EnablementQueryOptions(
  options?: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>[0],
) {
  return {
    queryKey: getCrmObjectLibrary202609EnablementQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm['object-library']['2026-09'].enablement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmObjectLibrary202609Enablement<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmObjectLibrary202609EnablementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmObjectLibrary202609EnablementQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm['object-library']['2026-09'].enablement.get({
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

export function getCrmObjectLibrary202609EnablementObjectTypeIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']>[0]
  >,
) {
  return ['crm', '/crm/object-library/2026-09/enablement/{objectTypeId}', toValue(params)] as const
}

export function getCrmObjectLibrary202609EnablementObjectTypeIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCrmObjectLibrary202609EnablementObjectTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm['object-library']['2026-09']
        .enablement(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmObjectLibrary202609EnablementObjectTypeId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmObjectLibrary202609EnablementObjectTypeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmObjectLibrary202609EnablementObjectTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm['object-library']['2026-09']
          .enablement(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
