import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ParentSearchkeywordsImpressionsMonthlyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/{parent}/searchkeywords/impressions/monthly',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1ParentSearchkeywordsImpressionsMonthlyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1ParentSearchkeywordsImpressionsMonthlyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .searchkeywords.impressions.monthly.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentSearchkeywordsImpressionsMonthly<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentSearchkeywordsImpressionsMonthlyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1>['searchkeywords']['impressions']['monthly']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ParentSearchkeywordsImpressionsMonthlyQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .searchkeywords.impressions.monthly.get({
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
