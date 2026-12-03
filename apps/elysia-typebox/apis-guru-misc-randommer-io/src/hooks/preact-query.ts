import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiCardQueryKey(options?: Parameters<typeof client.api.Card.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Card', keyArgs] as const
}

export function getApiCardQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Card.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Card.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Card.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Card.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCardQueryKey>
  >({
    queryKey: getApiCardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Card.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCard<
  TData = Extract<Awaited<ReturnType<typeof client.api.Card.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Card.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Card.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Card.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCard<
  TData = Extract<Awaited<ReturnType<typeof client.api.Card.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Card.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Card.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Card.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiCardTypesQueryKey() {
  return ['api', '/api/Card/Types'] as const
}

export function getApiCardTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Card.Types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Card.Types.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Card.Types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Card.Types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCardTypesQueryKey>
  >({
    queryKey: getApiCardTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Card.Types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCardTypes<
  TData = Extract<Awaited<ReturnType<typeof client.api.Card.Types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Card.Types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Card.Types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCardTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Card.Types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCardTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCardTypes<
  TData = Extract<Awaited<ReturnType<typeof client.api.Card.Types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Card.Types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Card.Types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCardTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Card.Types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCardTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFinanceCountriesQueryKey() {
  return ['api', '/api/Finance/Countries'] as const
}

export function getApiFinanceCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Finance.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Finance.Countries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Finance.Countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Finance.Countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFinanceCountriesQueryKey>
  >({
    queryKey: getApiFinanceCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Finance.Countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiFinanceCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Finance.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Finance.Countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Finance.Countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFinanceCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Finance.Countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFinanceCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFinanceCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Finance.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Finance.Countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Finance.Countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFinanceCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Finance.Countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFinanceCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFinanceCryptoAddressQueryKey(
  options?: Parameters<typeof client.api.Finance.CryptoAddress.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Finance/CryptoAddress', keyArgs] as const
}

export function getApiFinanceCryptoAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Finance.CryptoAddress.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFinanceCryptoAddressQueryKey>
  >({
    queryKey: getApiFinanceCryptoAddressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Finance.CryptoAddress.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiFinanceCryptoAddress<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFinanceCryptoAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Finance.CryptoAddress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFinanceCryptoAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFinanceCryptoAddress<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFinanceCryptoAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Finance.CryptoAddress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFinanceCryptoAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFinanceCryptoAddressTypesQueryKey() {
  return ['api', '/api/Finance/CryptoAddress/Types'] as const
}

export function getApiFinanceCryptoAddressTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.Finance.CryptoAddress.Types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFinanceCryptoAddressTypesQueryKey>
  >({
    queryKey: getApiFinanceCryptoAddressTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Finance.CryptoAddress.Types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiFinanceCryptoAddressTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFinanceCryptoAddressTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Finance.CryptoAddress.Types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiFinanceCryptoAddressTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiFinanceCryptoAddressTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFinanceCryptoAddressTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Finance.CryptoAddress.Types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiFinanceCryptoAddressTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiFinanceIbanCountryCodeQueryKey(
  params: Parameters<typeof client.api.Finance.Iban>[0],
) {
  return ['api', '/api/Finance/Iban/{countryCode}', params] as const
}

export function getApiFinanceIbanCountryCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Finance.Iban>[0],
  options?: Parameters<ReturnType<typeof client.api.Finance.Iban>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFinanceIbanCountryCodeQueryKey>
  >({
    queryKey: getApiFinanceIbanCountryCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Finance.Iban(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiFinanceIbanCountryCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Finance.Iban>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFinanceIbanCountryCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Finance.Iban>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiFinanceIbanCountryCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiFinanceIbanCountryCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Finance.Iban>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFinanceIbanCountryCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Finance.Iban>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiFinanceIbanCountryCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiFinanceVatValidatorMutationKey() {
  return ['api', '/api/Finance/Vat/Validator', 'POST'] as const
}

export function getPostApiFinanceVatValidatorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Finance.Vat.Validator.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Finance.Vat.Validator.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.Finance.Vat.Validator.post>[0]
      options: Parameters<typeof client.api.Finance.Vat.Validator.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFinanceVatValidatorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Finance.Vat.Validator.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFinanceVatValidator<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Finance.Vat.Validator.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Finance.Vat.Validator.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.Finance.Vat.Validator.post>[0]
          options: Parameters<typeof client.api.Finance.Vat.Validator.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFinanceVatValidatorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMiscCulturesQueryKey() {
  return ['api', '/api/Misc/Cultures'] as const
}

export function getApiMiscCulturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Misc.Cultures.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMiscCulturesQueryKey>
  >({
    queryKey: getApiMiscCulturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Misc.Cultures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMiscCultures<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMiscCulturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Misc.Cultures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMiscCulturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMiscCultures<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMiscCulturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Misc.Cultures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMiscCulturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMiscRandomAddressQueryKey(
  options: Parameters<(typeof client.api.Misc)['Random-Address']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Misc/Random-Address', keyArgs] as const
}

export function getApiMiscRandomAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.Misc)['Random-Address']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMiscRandomAddressQueryKey>
  >({
    queryKey: getApiMiscRandomAddressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Misc['Random-Address'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMiscRandomAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMiscRandomAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.Misc)['Random-Address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiMiscRandomAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMiscRandomAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMiscRandomAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.Misc)['Random-Address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiMiscRandomAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiNameQueryKey(options: Parameters<typeof client.api.Name.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Name', keyArgs] as const
}

export function getApiNameQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.get>>['error'], null>,
>(options: Parameters<typeof client.api.Name.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Name.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNameQueryKey>
  >({
    queryKey: getApiNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiName<
  TData = Extract<Awaited<ReturnType<typeof client.api.Name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiName<
  TData = Extract<Awaited<ReturnType<typeof client.api.Name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiNameBrandNameMutationKey() {
  return ['api', '/api/Name/BrandName', 'POST'] as const
}

export function getPostApiNameBrandNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.BrandName.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Name.BrandName.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.Name.BrandName.post>[0]
      options: Parameters<typeof client.api.Name.BrandName.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNameBrandNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Name.BrandName.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiNameBrandName<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.BrandName.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Name.BrandName.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.Name.BrandName.post>[0]
          options: Parameters<typeof client.api.Name.BrandName.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiNameBrandNameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiNameBusinessNameMutationKey() {
  return ['api', '/api/Name/BusinessName', 'POST'] as const
}

export function getPostApiNameBusinessNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.BusinessName.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Name.BusinessName.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.Name.BusinessName.post>[0]
      options: Parameters<typeof client.api.Name.BusinessName.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNameBusinessNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Name.BusinessName.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiNameBusinessName<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.BusinessName.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Name.BusinessName.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.Name.BusinessName.post>[0]
          options: Parameters<typeof client.api.Name.BusinessName.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiNameBusinessNameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiNameCulturesQueryKey() {
  return ['api', '/api/Name/Cultures'] as const
}

export function getApiNameCulturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Name.Cultures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.Cultures.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Name.Cultures.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Name.Cultures.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNameCulturesQueryKey>
  >({
    queryKey: getApiNameCulturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Name.Cultures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiNameCultures<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Name.Cultures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.Cultures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Name.Cultures.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiNameCulturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Name.Cultures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiNameCulturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiNameCultures<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Name.Cultures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.Cultures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Name.Cultures.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiNameCulturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Name.Cultures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiNameCulturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiNameSuggestionsQueryKey(
  options: Parameters<typeof client.api.Name.Suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Name/Suggestions', keyArgs] as const
}

export function getApiNameSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>['error'], null>,
>(options: Parameters<typeof client.api.Name.Suggestions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNameSuggestionsQueryKey>
  >({
    queryKey: getApiNameSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Name.Suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiNameSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNameSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Name.Suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiNameSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiNameSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNameSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Name.Suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiNameSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPhoneCountriesQueryKey() {
  return ['api', '/api/Phone/Countries'] as const
}

export function getApiPhoneCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Phone.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.Countries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Phone.Countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Phone.Countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPhoneCountriesQueryKey>
  >({
    queryKey: getApiPhoneCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Phone.Countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPhoneCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Phone.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.Countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Phone.Countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPhoneCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Phone.Countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPhoneCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPhoneCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Phone.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.Countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Phone.Countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPhoneCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Phone.Countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPhoneCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPhoneGenerateQueryKey(
  options: Parameters<typeof client.api.Phone.Generate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Phone/Generate', keyArgs] as const
}

export function getApiPhoneGenerateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Phone.Generate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.Generate.get>>['error'], null>,
>(options: Parameters<typeof client.api.Phone.Generate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Phone.Generate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPhoneGenerateQueryKey>
  >({
    queryKey: getApiPhoneGenerateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Phone.Generate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPhoneGenerate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Phone.Generate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.Generate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Phone.Generate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPhoneGenerateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Phone.Generate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiPhoneGenerateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPhoneGenerate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Phone.Generate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.Generate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Phone.Generate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPhoneGenerateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Phone.Generate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiPhoneGenerateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPhoneIMEIQueryKey(options: Parameters<typeof client.api.Phone.IMEI.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Phone/IMEI', keyArgs] as const
}

export function getApiPhoneIMEIQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>['error'], null>,
>(options: Parameters<typeof client.api.Phone.IMEI.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPhoneIMEIQueryKey>
  >({
    queryKey: getApiPhoneIMEIQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Phone.IMEI.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPhoneIMEI<
  TData = Extract<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPhoneIMEIQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Phone.IMEI.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiPhoneIMEIQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPhoneIMEI<
  TData = Extract<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPhoneIMEIQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Phone.IMEI.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiPhoneIMEIQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPhoneValidateQueryKey(
  options: Parameters<typeof client.api.Phone.Validate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Phone/Validate', keyArgs] as const
}

export function getApiPhoneValidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Phone.Validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.Validate.get>>['error'], null>,
>(options: Parameters<typeof client.api.Phone.Validate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Phone.Validate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPhoneValidateQueryKey>
  >({
    queryKey: getApiPhoneValidateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Phone.Validate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPhoneValidate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Phone.Validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.Validate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Phone.Validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPhoneValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Phone.Validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiPhoneValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPhoneValidate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Phone.Validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.Validate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Phone.Validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPhoneValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Phone.Validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiPhoneValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSocialNumberQueryKey() {
  return ['api', '/api/SocialNumber'] as const
}

export function getApiSocialNumberQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.SocialNumber.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.SocialNumber.get>>['error'], null>,
>(options?: Parameters<typeof client.api.SocialNumber.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.SocialNumber.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSocialNumberQueryKey>
  >({
    queryKey: getApiSocialNumberQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.SocialNumber.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSocialNumber<
  TData = Extract<Awaited<ReturnType<typeof client.api.SocialNumber.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.SocialNumber.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.SocialNumber.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSocialNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.SocialNumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSocialNumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSocialNumber<
  TData = Extract<Awaited<ReturnType<typeof client.api.SocialNumber.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.SocialNumber.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.SocialNumber.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSocialNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.SocialNumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSocialNumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSocialNumberMutationKey() {
  return ['api', '/api/SocialNumber', 'POST'] as const
}

export function getPostApiSocialNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.SocialNumber.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.SocialNumber.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.SocialNumber.post>[0]
      options: Parameters<typeof client.api.SocialNumber.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSocialNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.SocialNumber.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSocialNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.api.SocialNumber.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.SocialNumber.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.SocialNumber.post>[0]
          options: Parameters<typeof client.api.SocialNumber.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSocialNumberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTextHumanizeMutationKey() {
  return ['api', '/api/Text/Humanize', 'POST'] as const
}

export function getPostApiTextHumanizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.Humanize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Text.Humanize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.Text.Humanize.post>[0]
      options?: Parameters<typeof client.api.Text.Humanize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTextHumanizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Text.Humanize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTextHumanize<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.Humanize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.Text.Humanize.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.Text.Humanize.post>[0]
          options?: Parameters<typeof client.api.Text.Humanize.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTextHumanizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTextLoremIpsumQueryKey(
  options: Parameters<typeof client.api.Text.LoremIpsum.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Text/LoremIpsum', keyArgs] as const
}

export function getApiTextLoremIpsumQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>['error'], null>,
>(options: Parameters<typeof client.api.Text.LoremIpsum.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTextLoremIpsumQueryKey>
  >({
    queryKey: getApiTextLoremIpsumQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Text.LoremIpsum.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTextLoremIpsum<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTextLoremIpsumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Text.LoremIpsum.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiTextLoremIpsumQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTextLoremIpsum<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTextLoremIpsumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Text.LoremIpsum.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiTextLoremIpsumQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTextPasswordQueryKey(
  options: Parameters<typeof client.api.Text.Password.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Text/Password', keyArgs] as const
}

export function getApiTextPasswordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Text.Password.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.Password.get>>['error'], null>,
>(options: Parameters<typeof client.api.Text.Password.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Text.Password.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTextPasswordQueryKey>
  >({
    queryKey: getApiTextPasswordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Text.Password.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTextPassword<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Text.Password.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.Password.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Text.Password.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTextPasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Text.Password.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiTextPasswordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTextPassword<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Text.Password.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.Password.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Text.Password.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTextPasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Text.Password.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiTextPasswordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTextReviewMutationKey() {
  return ['api', '/api/Text/Review', 'POST'] as const
}

export function getPostApiTextReviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.Review.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Text.Review.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.Text.Review.post>[0]
      options: Parameters<typeof client.api.Text.Review.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTextReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Text.Review.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTextReview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.Review.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.Text.Review.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.Text.Review.post>[0]
          options: Parameters<typeof client.api.Text.Review.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTextReviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTextTransformMutationKey() {
  return ['api', '/api/Text/Transform', 'POST'] as const
}

export function getPostApiTextTransformMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.Transform.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Text.Transform.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.Text.Transform.post>[0]
      options: Parameters<typeof client.api.Text.Transform.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTextTransformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Text.Transform.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTextTransform<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Text.Transform.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Text.Transform.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.Text.Transform.post>[0]
          options: Parameters<typeof client.api.Text.Transform.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTextTransformMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
