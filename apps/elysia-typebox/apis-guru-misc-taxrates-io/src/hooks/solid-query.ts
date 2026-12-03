import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV1TaxCountrycodeQueryKey(
  options?: Parameters<typeof client.v1.tax.countrycode.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tax/countrycode', keyArgs] as const
}

export function getV1TaxCountrycodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.tax.countrycode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tax.countrycode.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.tax.countrycode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tax.countrycode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TaxCountrycodeQueryKey>
  >({
    queryKey: getV1TaxCountrycodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.tax.countrycode.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1TaxCountrycode<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.tax.countrycode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tax.countrycode.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.tax.countrycode.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1TaxCountrycodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tax.countrycode.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1TaxCountrycodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1TaxIpQueryKey(options?: Parameters<typeof client.v1.tax.ip.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tax/ip', keyArgs] as const
}

export function getV1TaxIpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tax.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tax.ip.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.tax.ip.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tax.ip.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TaxIpQueryKey>
  >({
    queryKey: getV1TaxIpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.tax.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1TaxIp<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tax.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tax.ip.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tax.ip.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1TaxIpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tax.ip.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1TaxIpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV3TaxRatesQueryKey(options?: Parameters<typeof client.v3.tax.rates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tax/rates', keyArgs] as const
}

export function getV3TaxRatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tax.rates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tax.rates.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tax.rates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tax.rates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3TaxRatesQueryKey>
  >({
    queryKey: getV3TaxRatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tax.rates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3TaxRates<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tax.rates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tax.rates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v3.tax.rates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV3TaxRatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tax.rates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3TaxRatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
