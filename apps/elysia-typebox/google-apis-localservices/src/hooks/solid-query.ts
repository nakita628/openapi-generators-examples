import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AccountReportsSearchQueryKey(
  options?: Parameters<(typeof client.v1)['accountReports:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accountReports:search', keyArgs] as const
}

export function getV1AccountReportsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['accountReports:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['accountReports:search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['accountReports:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['accountReports:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountReportsSearchQueryKey>
  >({
    queryKey: getV1AccountReportsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['accountReports:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1AccountReportsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['accountReports:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['accountReports:search']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['accountReports:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1AccountReportsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['accountReports:search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1AccountReportsSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1DetailedLeadReportsSearchQueryKey(
  options?: Parameters<(typeof client.v1)['detailedLeadReports:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/detailedLeadReports:search', keyArgs] as const
}

export function getV1DetailedLeadReportsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['detailedLeadReports:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['detailedLeadReports:search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['detailedLeadReports:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['detailedLeadReports:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DetailedLeadReportsSearchQueryKey>
  >({
    queryKey: getV1DetailedLeadReportsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['detailedLeadReports:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1DetailedLeadReportsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['detailedLeadReports:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['detailedLeadReports:search']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['detailedLeadReports:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1DetailedLeadReportsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['detailedLeadReports:search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1DetailedLeadReportsSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
