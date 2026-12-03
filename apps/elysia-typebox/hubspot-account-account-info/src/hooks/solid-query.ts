import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountInfoKey() {
  return ['account-info'] as const
}

export function getAccountInfo202609ApiUsageDailyPrivateAppsQueryKey() {
  return ['account-info', '/account-info/2026-09/api-usage/daily/private-apps'] as const
}

export function getAccountInfo202609ApiUsageDailyPrivateAppsQueryOptions<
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
  options?: Parameters<
    (typeof client)['account-info']['2026-09']['api-usage']['daily']['private-apps']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getAccountInfo202609ApiUsageDailyPrivateAppsQueryKey>
  >({
    queryKey: getAccountInfo202609ApiUsageDailyPrivateAppsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account-info']['2026-09']['api-usage'].daily[
        'private-apps'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountInfo202609ApiUsageDailyPrivateApps<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAccountInfo202609ApiUsageDailyPrivateAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['account-info']['2026-09']['api-usage']['daily']['private-apps']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountInfo202609ApiUsageDailyPrivateAppsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountInfo202609DetailsQueryKey() {
  return ['account-info', '/account-info/2026-09/details'] as const
}

export function getAccountInfo202609DetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['details']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['account-info']['2026-09']['details']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-info']['2026-09']['details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountInfo202609DetailsQueryKey>
  >({
    queryKey: getAccountInfo202609DetailsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account-info']['2026-09'].details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountInfo202609Details<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-info']['2026-09']['details']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['account-info']['2026-09']['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountInfo202609DetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account-info']['2026-09']['details']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountInfo202609DetailsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
