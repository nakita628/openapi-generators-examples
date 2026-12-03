import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getTaxRatesKey() {
  return ['tax-rates'] as const
}

export function getGetTaxRates202609TaxRatesKey(
  options?: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tax-rates', '/tax-rates/2026-09/tax-rates', keyArgs] as const
}

export function useGetTaxRates202609TaxRates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxRates202609TaxRatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tax-rates']['2026-09']['tax-rates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxRates202609TaxRates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxRates202609TaxRatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tax-rates']['2026-09']['tax-rates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTaxRates202609TaxRatesTaxRateGroupIdKey(
  params: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']>[0],
) {
  return ['tax-rates', '/tax-rates/2026-09/tax-rates/{taxRateGroupId}', params] as const
}

export function useGetTaxRates202609TaxRatesTaxRateGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxRates202609TaxRatesTaxRateGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tax-rates']['2026-09']
          ['tax-rates'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxRates202609TaxRatesTaxRateGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['tax-rates']['2026-09']['tax-rates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxRates202609TaxRatesTaxRateGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['tax-rates']['2026-09']['tax-rates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tax-rates']['2026-09']
          ['tax-rates'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
