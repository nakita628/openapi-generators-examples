import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getTaxRatesKey() {
  return ['tax-rates'] as const
}

export function getTaxRates202609TaxRatesQueryKey(
  options?: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tax-rates', '/tax-rates/2026-09/tax-rates', keyArgs] as const
}

export function getTaxRates202609TaxRatesQueryOptions(
  options?: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>[0],
) {
  return {
    queryKey: getTaxRates202609TaxRatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['tax-rates']['2026-09']['tax-rates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTaxRates202609TaxRates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaxRates202609TaxRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaxRates202609TaxRatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['tax-rates']['2026-09']['tax-rates'].get({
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

export function getTaxRates202609TaxRatesTaxRateGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']>[0]>,
) {
  return ['tax-rates', '/tax-rates/2026-09/tax-rates/{taxRateGroupId}', toValue(params)] as const
}

export function getTaxRates202609TaxRatesTaxRateGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTaxRates202609TaxRatesTaxRateGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['tax-rates']['2026-09']
        ['tax-rates'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTaxRates202609TaxRatesTaxRateGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTaxRates202609TaxRatesTaxRateGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTaxRates202609TaxRatesTaxRateGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['tax-rates']['2026-09']
          ['tax-rates'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
