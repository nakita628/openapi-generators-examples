import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getSettingsKey() {
  return ['settings'] as const
}

export function getPostSettingsCurrencies202609CentralFxRatesAddCurrencyMutationKey() {
  return ['settings', '/settings/currencies/2026-09/central-fx-rates/add-currency', 'POST'] as const
}

export function getPostSettingsCurrencies202609CentralFxRatesAddCurrencyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
      >[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsCurrencies202609CentralFxRatesAddCurrencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.currencies['2026-09']['central-fx-rates'][
        'add-currency'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['central-fx-rates']['add-currency']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsCurrencies202609CentralFxRatesAddCurrencyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsCurrencies202609CentralFxRatesInformationQueryKey() {
  return ['settings', '/settings/currencies/2026-09/central-fx-rates/information'] as const
}

export function getSettingsCurrencies202609CentralFxRatesInformationQueryOptions(
  options?: Parameters<
    (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
  >[0],
) {
  return {
    queryKey: getSettingsCurrencies202609CentralFxRatesInformationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.currencies['2026-09'][
        'central-fx-rates'
      ].information.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsCurrencies202609CentralFxRatesInformation<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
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
                (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsCurrencies202609CentralFxRatesInformationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.settings.currencies)['2026-09']['central-fx-rates']['information']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsCurrencies202609CentralFxRatesInformationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.currencies['2026-09'][
          'central-fx-rates'
        ].information.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesQueryKey() {
  return [
    'settings',
    '/settings/currencies/2026-09/central-fx-rates/unsupported-currencies',
  ] as const
}

export function getSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesQueryOptions(
  options?: Parameters<
    (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
  >[0],
) {
  return {
    queryKey: getSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.currencies['2026-09']['central-fx-rates'][
        'unsupported-currencies'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsCurrencies202609CentralFxRatesUnsupportedCurrencies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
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
                (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.settings.currencies)['2026-09']['central-fx-rates']['unsupported-currencies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.currencies['2026-09']['central-fx-rates'][
          'unsupported-currencies'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSettingsCurrencies202609CodesQueryKey() {
  return ['settings', '/settings/currencies/2026-09/codes'] as const
}

export function getSettingsCurrencies202609CodesQueryOptions(
  options?: Parameters<(typeof client.settings.currencies)['2026-09']['codes']['get']>[0],
) {
  return {
    queryKey: getSettingsCurrencies202609CodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.currencies['2026-09'].codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsCurrencies202609Codes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['codes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['codes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['codes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsCurrencies202609CodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings.currencies)['2026-09']['codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsCurrencies202609CodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.currencies['2026-09'].codes.get({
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

export function getSettingsCurrencies202609CompanyCurrencyQueryKey() {
  return ['settings', '/settings/currencies/2026-09/company-currency'] as const
}

export function getSettingsCurrencies202609CompanyCurrencyQueryOptions(
  options?: Parameters<
    (typeof client.settings.currencies)['2026-09']['company-currency']['get']
  >[0],
) {
  return {
    queryKey: getSettingsCurrencies202609CompanyCurrencyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.currencies['2026-09']['company-currency'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsCurrencies202609CompanyCurrency<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>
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
              ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsCurrencies202609CompanyCurrencyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.settings.currencies)['2026-09']['company-currency']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsCurrencies202609CompanyCurrencyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.currencies['2026-09']['company-currency'].get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSettingsCurrencies202609CompanyCurrencyMutationKey() {
  return ['settings', '/settings/currencies/2026-09/company-currency', 'PUT'] as const
}

export function getPutSettingsCurrencies202609CompanyCurrencyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings.currencies)['2026-09']['company-currency']['put']>[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['company-currency']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsCurrencies202609CompanyCurrencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.currencies['2026-09']['company-currency'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutSettingsCurrencies202609CompanyCurrency<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.settings.currencies)['2026-09']['company-currency']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['company-currency']['put']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['company-currency']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSettingsCurrencies202609CompanyCurrencyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsCurrencies202609ExchangeRatesQueryKey(
  options?: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/currencies/2026-09/exchange-rates', keyArgs] as const
}

export function getSettingsCurrencies202609ExchangeRatesQueryOptions(
  options?: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>[0],
) {
  return {
    queryKey: getSettingsCurrencies202609ExchangeRatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.currencies['2026-09']['exchange-rates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsCurrencies202609ExchangeRates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>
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
              ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsCurrencies202609ExchangeRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsCurrencies202609ExchangeRatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.currencies['2026-09']['exchange-rates'].get({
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

export function getPostSettingsCurrencies202609ExchangeRatesMutationKey() {
  return ['settings', '/settings/currencies/2026-09/exchange-rates', 'POST'] as const
}

export function getPostSettingsCurrencies202609ExchangeRatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']['post']>[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsCurrencies202609ExchangeRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.currencies['2026-09']['exchange-rates'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsCurrencies202609ExchangeRates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsCurrencies202609ExchangeRatesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSettingsCurrencies202609ExchangeRatesBatchCreateMutationKey() {
  return ['settings', '/settings/currencies/2026-09/exchange-rates/batch/create', 'POST'] as const
}

export function getPostSettingsCurrencies202609ExchangeRatesBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsCurrencies202609ExchangeRatesBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.currencies['2026-09'][
        'exchange-rates'
      ].batch.create.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['create']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsCurrencies202609ExchangeRatesBatchCreateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSettingsCurrencies202609ExchangeRatesBatchReadMutationKey() {
  return ['settings', '/settings/currencies/2026-09/exchange-rates/batch/read', 'POST'] as const
}

export function getPostSettingsCurrencies202609ExchangeRatesBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsCurrencies202609ExchangeRatesBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.currencies['2026-09'][
        'exchange-rates'
      ].batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['read']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsCurrencies202609ExchangeRatesBatchReadMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSettingsCurrencies202609ExchangeRatesBatchUpdateMutationKey() {
  return ['settings', '/settings/currencies/2026-09/exchange-rates/batch/update', 'POST'] as const
}

export function getPostSettingsCurrencies202609ExchangeRatesBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsCurrencies202609ExchangeRatesBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.currencies['2026-09'][
        'exchange-rates'
      ].batch.update.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['batch']['update']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsCurrencies202609ExchangeRatesBatchUpdateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsCurrencies202609ExchangeRatesCurrentQueryKey() {
  return ['settings', '/settings/currencies/2026-09/exchange-rates/current'] as const
}

export function getSettingsCurrencies202609ExchangeRatesCurrentQueryOptions(
  options?: Parameters<
    (typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']
  >[0],
) {
  return {
    queryKey: getSettingsCurrencies202609ExchangeRatesCurrentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.currencies['2026-09'][
        'exchange-rates'
      ].current.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsCurrencies202609ExchangeRatesCurrent<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']>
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
                (typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsCurrencies202609ExchangeRatesCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.settings.currencies)['2026-09']['exchange-rates']['current']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsCurrencies202609ExchangeRatesCurrentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.currencies['2026-09'][
          'exchange-rates'
        ].current.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSettingsCurrencies202609ExchangeRatesUpdateVisibilityMutationKey() {
  return [
    'settings',
    '/settings/currencies/2026-09/exchange-rates/update-visibility',
    'POST',
  ] as const
}

export function getPostSettingsCurrencies202609ExchangeRatesUpdateVisibilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
      >[0]
      options?: Parameters<
        (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsCurrencies202609ExchangeRatesUpdateVisibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.currencies['2026-09']['exchange-rates'][
        'update-visibility'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
            >[0]
            options?: Parameters<
              (typeof client.settings.currencies)['2026-09']['exchange-rates']['update-visibility']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostSettingsCurrencies202609ExchangeRatesUpdateVisibilityMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsCurrencies202609ExchangeRatesExchangeRateIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']>[0]
  >,
) {
  return [
    'settings',
    '/settings/currencies/2026-09/exchange-rates/{exchangeRateId}',
    toValue(params),
  ] as const
}

export function getSettingsCurrencies202609ExchangeRatesExchangeRateIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSettingsCurrencies202609ExchangeRatesExchangeRateIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.currencies['2026-09']
        ['exchange-rates'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsCurrencies202609ExchangeRatesExchangeRateId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsCurrencies202609ExchangeRatesExchangeRateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSettingsCurrencies202609ExchangeRatesExchangeRateIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.currencies['2026-09']
          ['exchange-rates'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSettingsCurrencies202609ExchangeRatesExchangeRateIdMutationKey() {
  return [
    'settings',
    '/settings/currencies/2026-09/exchange-rates/{exchangeRateId}',
    'PATCH',
  ] as const
}

export function getPatchSettingsCurrencies202609ExchangeRatesExchangeRateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsCurrencies202609ExchangeRatesExchangeRateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.currencies['2026-09']
        ['exchange-rates'](toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.settings.currencies)['2026-09']['exchange-rates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.settings.currencies)['2026-09']['exchange-rates']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.settings.currencies)['2026-09']['exchange-rates']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSettingsCurrencies202609ExchangeRatesExchangeRateIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
