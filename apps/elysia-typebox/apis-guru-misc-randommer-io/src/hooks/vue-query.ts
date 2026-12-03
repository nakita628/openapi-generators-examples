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

export function getApiKey() {
  return ['api'] as const
}

export function getApiCardQueryKey(options?: Parameters<typeof client.api.Card.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Card', keyArgs] as const
}

export function getApiCardQueryOptions(options?: Parameters<typeof client.api.Card.get>[0]) {
  return {
    queryKey: getApiCardQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Card.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCard<
  TData = Extract<Awaited<ReturnType<typeof client.api.Card.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Card.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Card.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Card.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Card.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCardQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Card.get({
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

export function getApiCardTypesQueryKey() {
  return ['api', '/api/Card/Types'] as const
}

export function getApiCardTypesQueryOptions(
  options?: Parameters<typeof client.api.Card.Types.get>[0],
) {
  return {
    queryKey: getApiCardTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Card.Types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCardTypes<
  TData = Extract<Awaited<ReturnType<typeof client.api.Card.Types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Card.Types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Card.Types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Card.Types.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCardTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Card.Types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCardTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Card.Types.get({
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

export function getApiFinanceCountriesQueryKey() {
  return ['api', '/api/Finance/Countries'] as const
}

export function getApiFinanceCountriesQueryOptions(
  options?: Parameters<typeof client.api.Finance.Countries.get>[0],
) {
  return {
    queryKey: getApiFinanceCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Finance.Countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Finance.Countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Finance.Countries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFinanceCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Finance.Countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFinanceCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Finance.Countries.get({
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

export function getApiFinanceCryptoAddressQueryKey(
  options?: Parameters<typeof client.api.Finance.CryptoAddress.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Finance/CryptoAddress', keyArgs] as const
}

export function getApiFinanceCryptoAddressQueryOptions(
  options?: Parameters<typeof client.api.Finance.CryptoAddress.get>[0],
) {
  return {
    queryKey: getApiFinanceCryptoAddressQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Finance.CryptoAddress.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFinanceCryptoAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Finance.CryptoAddress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFinanceCryptoAddressQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Finance.CryptoAddress.get({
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

export function getApiFinanceCryptoAddressTypesQueryKey() {
  return ['api', '/api/Finance/CryptoAddress/Types'] as const
}

export function getApiFinanceCryptoAddressTypesQueryOptions(
  options?: Parameters<typeof client.api.Finance.CryptoAddress.Types.get>[0],
) {
  return {
    queryKey: getApiFinanceCryptoAddressTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Finance.CryptoAddress.Types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Finance.CryptoAddress.Types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFinanceCryptoAddressTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiFinanceCryptoAddressTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Finance.CryptoAddress.Types.get({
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

export function getApiFinanceIbanCountryCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Finance.Iban>[0]>,
) {
  return ['api', '/api/Finance/Iban/{countryCode}', toValue(params)] as const
}

export function getApiFinanceIbanCountryCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Finance.Iban>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Finance.Iban>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFinanceIbanCountryCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Finance.Iban(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Finance.Iban>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Finance.Iban>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFinanceIbanCountryCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiFinanceIbanCountryCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Finance.Iban(toValue(params)).get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiMiscCulturesQueryOptions(
  options?: Parameters<typeof client.api.Misc.Cultures.get>[0],
) {
  return {
    queryKey: getApiMiscCulturesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Misc.Cultures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Misc.Cultures.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMiscCulturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Misc.Cultures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMiscCulturesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Misc.Cultures.get({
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

export function getApiMiscRandomAddressQueryKey(
  options: Parameters<(typeof client.api.Misc)['Random-Address']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Misc/Random-Address', keyArgs] as const
}

export function getApiMiscRandomAddressQueryOptions(
  options: Parameters<(typeof client.api.Misc)['Random-Address']['get']>[0],
) {
  return {
    queryKey: getApiMiscRandomAddressQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Misc['Random-Address'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.Misc)['Random-Address']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMiscRandomAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.Misc)['Random-Address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMiscRandomAddressQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Misc['Random-Address'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiNameQueryKey(options: Parameters<typeof client.api.Name.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Name', keyArgs] as const
}

export function getApiNameQueryOptions(options: Parameters<typeof client.api.Name.get>[0]) {
  return {
    queryKey: getApiNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiName<
  TData = Extract<Awaited<ReturnType<typeof client.api.Name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Name.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Name.get>>, { error: null }>['data'],
          ReturnType<typeof getApiNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Name.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiNameCulturesQueryOptions(
  options?: Parameters<typeof client.api.Name.Cultures.get>[0],
) {
  return {
    queryKey: getApiNameCulturesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Name.Cultures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Name.Cultures.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Name.Cultures.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNameCulturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Name.Cultures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNameCulturesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Name.Cultures.get({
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

export function getApiNameSuggestionsQueryKey(
  options: Parameters<typeof client.api.Name.Suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Name/Suggestions', keyArgs] as const
}

export function getApiNameSuggestionsQueryOptions(
  options: Parameters<typeof client.api.Name.Suggestions.get>[0],
) {
  return {
    queryKey: getApiNameSuggestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Name.Suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Name.Suggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNameSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Name.Suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNameSuggestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Name.Suggestions.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPhoneCountriesQueryKey() {
  return ['api', '/api/Phone/Countries'] as const
}

export function getApiPhoneCountriesQueryOptions(
  options?: Parameters<typeof client.api.Phone.Countries.get>[0],
) {
  return {
    queryKey: getApiPhoneCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Phone.Countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Phone.Countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Phone.Countries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPhoneCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Phone.Countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPhoneCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Phone.Countries.get({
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

export function getApiPhoneGenerateQueryKey(
  options: Parameters<typeof client.api.Phone.Generate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Phone/Generate', keyArgs] as const
}

export function getApiPhoneGenerateQueryOptions(
  options: Parameters<typeof client.api.Phone.Generate.get>[0],
) {
  return {
    queryKey: getApiPhoneGenerateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Phone.Generate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Phone.Generate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Phone.Generate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPhoneGenerateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Phone.Generate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPhoneGenerateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Phone.Generate.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPhoneIMEIQueryKey(options: Parameters<typeof client.api.Phone.IMEI.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Phone/IMEI', keyArgs] as const
}

export function getApiPhoneIMEIQueryOptions(
  options: Parameters<typeof client.api.Phone.IMEI.get>[0],
) {
  return {
    queryKey: getApiPhoneIMEIQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Phone.IMEI.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPhoneIMEI<
  TData = Extract<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Phone.IMEI.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPhoneIMEIQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Phone.IMEI.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPhoneIMEIQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Phone.IMEI.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPhoneValidateQueryKey(
  options: Parameters<typeof client.api.Phone.Validate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Phone/Validate', keyArgs] as const
}

export function getApiPhoneValidateQueryOptions(
  options: Parameters<typeof client.api.Phone.Validate.get>[0],
) {
  return {
    queryKey: getApiPhoneValidateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Phone.Validate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Phone.Validate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Phone.Validate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPhoneValidateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Phone.Validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPhoneValidateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Phone.Validate.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSocialNumberQueryKey() {
  return ['api', '/api/SocialNumber'] as const
}

export function getApiSocialNumberQueryOptions(
  options?: Parameters<typeof client.api.SocialNumber.get>[0],
) {
  return {
    queryKey: getApiSocialNumberQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.SocialNumber.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSocialNumber<
  TData = Extract<Awaited<ReturnType<typeof client.api.SocialNumber.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.SocialNumber.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.SocialNumber.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.SocialNumber.get>>, { error: null }>['data'],
          ReturnType<typeof getApiSocialNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.SocialNumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSocialNumberQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.SocialNumber.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.SocialNumber.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.SocialNumber.post>[0]
            options: Parameters<typeof client.api.SocialNumber.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Text.Humanize.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.Text.Humanize.post>[0]
            options?: Parameters<typeof client.api.Text.Humanize.post>[1]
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

export function getApiTextLoremIpsumQueryOptions(
  options: Parameters<typeof client.api.Text.LoremIpsum.get>[0],
) {
  return {
    queryKey: getApiTextLoremIpsumQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Text.LoremIpsum.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Text.LoremIpsum.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTextLoremIpsumQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Text.LoremIpsum.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTextLoremIpsumQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Text.LoremIpsum.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTextPasswordQueryKey(
  options: Parameters<typeof client.api.Text.Password.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Text/Password', keyArgs] as const
}

export function getApiTextPasswordQueryOptions(
  options: Parameters<typeof client.api.Text.Password.get>[0],
) {
  return {
    queryKey: getApiTextPasswordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Text.Password.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Text.Password.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Text.Password.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTextPasswordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.Text.Password.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTextPasswordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Text.Password.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Text.Review.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.Text.Review.post>[0]
            options: Parameters<typeof client.api.Text.Review.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
