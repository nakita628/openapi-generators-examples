import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSettingsKey() {
  return ['settings'] as const
}

export function getPostSettingsCurrencies202609CentralFxRatesAddCurrencyKey() {
  return ['settings', '/settings/currencies/2026-09/central-fx-rates/add-currency', 'POST'] as const
}

export function usePostSettingsCurrencies202609CentralFxRatesAddCurrency<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
      >[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsCurrencies202609CentralFxRatesAddCurrencyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
        >[0]
        options?: Parameters<
          (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.currencies['2026-09']['central-fx-rates'][
          'add-currency'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsCurrencies202609CentralFxRatesInformationKey() {
  return ['settings', '/settings/currencies/2026-09/central-fx-rates/information'] as const
}

export function useGetSettingsCurrencies202609CentralFxRatesInformation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609CentralFxRatesInformationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.currencies['2026-09']['central-fx-rates'].information.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsCurrencies202609CentralFxRatesInformation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609CentralFxRatesInformationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.currencies['2026-09']['central-fx-rates'].information.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesKey() {
  return [
    'settings',
    '/settings/currencies/2026-09/central-fx-rates/unsupported-currencies',
  ] as const
}

export function useGetSettingsCurrencies202609CentralFxRatesUnsupportedCurrencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.currencies['2026-09']['central-fx-rates'][
            'unsupported-currencies'
          ].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsCurrencies202609CentralFxRatesUnsupportedCurrencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.currencies['2026-09']['central-fx-rates'][
            'unsupported-currencies'
          ].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsCurrencies202609CodesKey() {
  return ['settings', '/settings/currencies/2026-09/codes'] as const
}

export function useGetSettingsCurrencies202609Codes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['codes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['codes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.currencies)['2026-09']['codes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609CodesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['codes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.currencies['2026-09'].codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsCurrencies202609Codes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['codes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['codes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.currencies)['2026-09']['codes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609CodesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['codes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.currencies['2026-09'].codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsCurrencies202609CompanyCurrencyKey() {
  return ['settings', '/settings/currencies/2026-09/company-currency'] as const
}

export function useGetSettingsCurrencies202609CompanyCurrency<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609CompanyCurrencyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.currencies['2026-09']['company-currency'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsCurrencies202609CompanyCurrency<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609CompanyCurrencyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.currencies['2026-09']['company-currency'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSettingsCurrencies202609CompanyCurrencyKey() {
  return ['settings', '/settings/currencies/2026-09/company-currency', 'PUT'] as const
}

export function usePutSettingsCurrencies202609CompanyCurrency<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.settings.currencies)['2026-09']['company-currency']['put']>[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['company-currency']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSettingsCurrencies202609CompanyCurrencyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.settings.currencies)['2026-09']['company-currency']['put']
        >[0]
        options?: Parameters<
          (typeof client.settings.currencies)['2026-09']['company-currency']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['company-currency']['put']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['company-currency']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.currencies['2026-09']['company-currency'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsCurrencies202609ExchangeRatesKey(
  options?: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/currencies/2026-09/exchange-rates', keyArgs] as const
}

export function useGetSettingsCurrencies202609ExchangeRates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609ExchangeRatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.currencies['2026-09']['exchange-rates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsCurrencies202609ExchangeRates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609ExchangeRatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.currencies['2026-09']['exchange-rates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSettingsCurrencies202609ExchangeRatesKey() {
  return ['settings', '/settings/currencies/2026-09/exchange-rates', 'POST'] as const
}

export function usePostSettingsCurrencies202609ExchangeRates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']['post']>[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsCurrencies202609ExchangeRatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['post']
        >[0]
        options?: Parameters<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.currencies['2026-09']['exchange-rates'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSettingsCurrencies202609ExchangeRatesBatchCreateKey() {
  return ['settings', '/settings/currencies/2026-09/exchange-rates/batch/create', 'POST'] as const
}

export function usePostSettingsCurrencies202609ExchangeRatesBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsCurrencies202609ExchangeRatesBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
        >[0]
        options?: Parameters<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.currencies['2026-09'][
          'exchange-rates'
        ].batch.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSettingsCurrencies202609ExchangeRatesBatchReadKey() {
  return ['settings', '/settings/currencies/2026-09/exchange-rates/batch/read', 'POST'] as const
}

export function usePostSettingsCurrencies202609ExchangeRatesBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsCurrencies202609ExchangeRatesBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.currencies['2026-09'][
          'exchange-rates'
        ].batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSettingsCurrencies202609ExchangeRatesBatchUpdateKey() {
  return ['settings', '/settings/currencies/2026-09/exchange-rates/batch/update', 'POST'] as const
}

export function usePostSettingsCurrencies202609ExchangeRatesBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsCurrencies202609ExchangeRatesBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
        >[0]
        options?: Parameters<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.currencies['2026-09'][
          'exchange-rates'
        ].batch.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsCurrencies202609ExchangeRatesCurrentKey() {
  return ['settings', '/settings/currencies/2026-09/exchange-rates/current'] as const
}

export function useGetSettingsCurrencies202609ExchangeRatesCurrent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609ExchangeRatesCurrentKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.currencies['2026-09']['exchange-rates'].current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsCurrencies202609ExchangeRatesCurrent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609ExchangeRatesCurrentKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.settings.currencies['2026-09']['exchange-rates'].current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSettingsCurrencies202609ExchangeRatesUpdateVisibilityKey() {
  return [
    'settings',
    '/settings/currencies/2026-09/exchange-rates/update-visibility',
    'POST',
  ] as const
}

export function usePostSettingsCurrencies202609ExchangeRatesUpdateVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
      >[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsCurrencies202609ExchangeRatesUpdateVisibilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
        >[0]
        options?: Parameters<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.currencies['2026-09']['exchange-rates'][
          'update-visibility'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsCurrencies202609ExchangeRatesExchangeRateIdKey(
  params: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']>[0],
) {
  return [
    'settings',
    '/settings/currencies/2026-09/exchange-rates/{exchangeRateId}',
    params,
  ] as const
}

export function useGetSettingsCurrencies202609ExchangeRatesExchangeRateId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609ExchangeRatesExchangeRateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.currencies['2026-09']
          ['exchange-rates'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsCurrencies202609ExchangeRatesExchangeRateId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsCurrencies202609ExchangeRatesExchangeRateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.currencies['2026-09']
          ['exchange-rates'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSettingsCurrencies202609ExchangeRatesExchangeRateIdKey() {
  return [
    'settings',
    '/settings/currencies/2026-09/exchange-rates/{exchangeRateId}',
    'PATCH',
  ] as const
}

export function usePatchSettingsCurrencies202609ExchangeRatesExchangeRateId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSettingsCurrencies202609ExchangeRatesExchangeRateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.currencies['2026-09']
          ['exchange-rates'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
