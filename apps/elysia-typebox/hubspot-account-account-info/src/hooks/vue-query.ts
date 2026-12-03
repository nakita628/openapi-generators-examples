import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getAccountInfoKey() {
  return ['account-info'] as const
}

export function getAccountInfo202609ApiUsageDailyPrivateAppsQueryKey() {
  return ['account-info', '/account-info/2026-09/api-usage/daily/private-apps'] as const
}

export function getAccountInfo202609ApiUsageDailyPrivateAppsQueryOptions(
  options?: Parameters<
    (typeof client)['account-info']['2026-09']['api-usage']['daily']['private-apps']['get']
  >[0],
) {
  return {
    queryKey: getAccountInfo202609ApiUsageDailyPrivateAppsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['account-info']['2026-09']['api-usage'].daily[
        'private-apps'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountInfo202609ApiUsageDailyPrivateApps<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['account-info']['2026-09']['api-usage']['daily']['private-apps']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['account-info']['2026-09']['api-usage']['daily']['private-apps']['get']
      >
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
              ReturnType<
                (typeof client)['account-info']['2026-09']['api-usage']['daily']['private-apps']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['account-info']['2026-09']['api-usage']['daily']['private-apps']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInfo202609ApiUsageDailyPrivateAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['account-info']['2026-09']['api-usage']['daily']['private-apps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountInfo202609ApiUsageDailyPrivateAppsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['account-info']['2026-09']['api-usage'].daily[
          'private-apps'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountInfo202609DetailsQueryKey() {
  return ['account-info', '/account-info/2026-09/details'] as const
}

export function getAccountInfo202609DetailsQueryOptions(
  options?: Parameters<(typeof client)['account-info']['2026-09']['details']['get']>[0],
) {
  return {
    queryKey: getAccountInfo202609DetailsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['account-info']['2026-09'].details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountInfo202609Details<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['details']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['account-info']['2026-09']['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['account-info']['2026-09']['details']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountInfo202609DetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account-info']['2026-09']['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountInfo202609DetailsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['account-info']['2026-09'].details.get({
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
