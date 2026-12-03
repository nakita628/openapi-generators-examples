import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getTaxRates202609TaxRatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaxRates202609TaxRatesQueryKey>
  >({
    queryKey: getTaxRates202609TaxRatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tax-rates']['2026-09']['tax-rates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxRates202609TaxRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaxRates202609TaxRatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaxRates202609TaxRates<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxRates202609TaxRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaxRates202609TaxRatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaxRates202609TaxRatesTaxRateGroupIdQueryKey(
  params: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']>[0],
) {
  return ['tax-rates', '/tax-rates/2026-09/tax-rates/{taxRateGroupId}', params] as const
}

export function getTaxRates202609TaxRatesTaxRateGroupIdQueryOptions<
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
  params: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']>[0],
  options?: Parameters<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaxRates202609TaxRatesTaxRateGroupIdQueryKey>
  >({
    queryKey: getTaxRates202609TaxRatesTaxRateGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tax-rates']['2026-09']
        ['tax-rates'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxRates202609TaxRatesTaxRateGroupIdQueryKey>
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
      ...getTaxRates202609TaxRatesTaxRateGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaxRates202609TaxRatesTaxRateGroupId<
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
  params: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxRates202609TaxRatesTaxRateGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaxRates202609TaxRatesTaxRateGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
