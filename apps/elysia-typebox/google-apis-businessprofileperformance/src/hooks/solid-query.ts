import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ParentSearchkeywordsImpressionsMonthlyQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/searchkeywords/impressions/monthly', params, keyArgs] as const
}

export function getV1ParentSearchkeywordsImpressionsMonthlyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentSearchkeywordsImpressionsMonthlyQueryKey>
  >({
    queryKey: getV1ParentSearchkeywordsImpressionsMonthlyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .searchkeywords.impressions.monthly.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentSearchkeywordsImpressionsMonthly<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentSearchkeywordsImpressionsMonthlyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ParentSearchkeywordsImpressionsMonthlyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
