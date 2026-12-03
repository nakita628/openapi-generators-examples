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

export function getAddressesKey() {
  return ['addresses'] as const
}

export function getAutocompleteKey() {
  return ['autocomplete'] as const
}

export function getCleanseKey() {
  return ['cleanse'] as const
}

export function getEmailsKey() {
  return ['emails'] as const
}

export function getKeysKey() {
  return ['keys'] as const
}

export function getPhoneNumbersKey() {
  return ['phone_numbers'] as const
}

export function getPlacesKey() {
  return ['places'] as const
}

export function getPostcodesKey() {
  return ['postcodes'] as const
}

export function getUdprnKey() {
  return ['udprn'] as const
}

export function getUmprnKey() {
  return ['umprn'] as const
}

export function getAddressesQueryKey(options: Parameters<typeof client.addresses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses', keyArgs] as const
}

export function getAddressesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(options: Parameters<typeof client.addresses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesQueryKey>
  >({
    queryKey: getAddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.addresses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAddressesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAddressesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAutocompleteAddressesQueryKey(
  options?: Parameters<typeof client.autocomplete.addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['autocomplete', '/autocomplete/addresses', keyArgs] as const
}

export function getAutocompleteAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete.addresses.get>>['error'], null>,
>(options?: Parameters<typeof client.autocomplete.addresses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.autocomplete.addresses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAutocompleteAddressesQueryKey>
  >({
    queryKey: getAutocompleteAddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.autocomplete.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAutocompleteAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete.addresses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutocompleteAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.autocomplete.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAutocompleteAddressesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAutocompleteAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete.addresses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutocompleteAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.autocomplete.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAutocompleteAddressesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAutocompleteAddressesAddressGbrQueryKey(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['autocomplete', '/autocomplete/addresses/{address}/gbr', params, keyArgs] as const
}

export function getAutocompleteAddressesAddressGbrQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutocompleteAddressesAddressGbrQueryKey>
  >({
    queryKey: getAutocompleteAddressesAddressGbrQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.autocomplete
        .addresses(params)
        .gbr.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAutocompleteAddressesAddressGbr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutocompleteAddressesAddressGbrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutocompleteAddressesAddressGbrQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutocompleteAddressesAddressGbr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutocompleteAddressesAddressGbrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutocompleteAddressesAddressGbrQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAutocompleteAddressesAddressUsaQueryKey(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['autocomplete', '/autocomplete/addresses/{address}/usa', params, keyArgs] as const
}

export function getAutocompleteAddressesAddressUsaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutocompleteAddressesAddressUsaQueryKey>
  >({
    queryKey: getAutocompleteAddressesAddressUsaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.autocomplete
        .addresses(params)
        .usa.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAutocompleteAddressesAddressUsa<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutocompleteAddressesAddressUsaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutocompleteAddressesAddressUsaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutocompleteAddressesAddressUsa<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.autocomplete.addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutocompleteAddressesAddressUsaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutocompleteAddressesAddressUsaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCleanseAddressesMutationKey() {
  return ['cleanse', '/cleanse/addresses', 'POST'] as const
}

export function getPostCleanseAddressesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cleanse.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cleanse.addresses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cleanse.addresses.post>[0]
      options?: Parameters<typeof client.cleanse.addresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCleanseAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cleanse.addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCleanseAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.cleanse.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cleanse.addresses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cleanse.addresses.post>[0]
          options?: Parameters<typeof client.cleanse.addresses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCleanseAddressesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailsQueryKey(options: Parameters<typeof client.emails.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails', keyArgs] as const
}

export function getEmailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(options: Parameters<typeof client.emails.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsQueryKey>
  >({
    queryKey: getEmailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emails.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKeysKeyQueryKey(params: Parameters<typeof client.keys>[0]) {
  return ['keys', '/keys/{key}', params] as const
}

export function getKeysKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeysKeyQueryKey>
  >({
    queryKey: getKeysKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeysKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKeysKeyConfigsQueryKey(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/configs', params, keyArgs] as const
}

export function getKeysKeyConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKeysKeyConfigsQueryKey>
  >({
    queryKey: getKeysKeyConfigsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysKeyConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysKeyConfigsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeysKeyConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysKeyConfigsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKeysKeyConfigsMutationKey() {
  return ['keys', '/keys/{key}/configs', 'POST'] as const
}

export function getPostKeysKeyConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.keys>['configs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.keys>['configs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeysKeyConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).configs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeysKeyConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.keys>['configs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.keys>['configs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeysKeyConfigsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeysKeyConfigsConfigQueryKey(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
) {
  return ['keys', '/keys/{key}/configs/{config}', params, params2] as const
}

export function getKeysKeyConfigsConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKeysKeyConfigsConfigQueryKey>
  >({
    queryKey: getKeysKeyConfigsConfigQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .configs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysKeyConfigsConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyConfigsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getKeysKeyConfigsConfigQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKeysKeyConfigsConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyConfigsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getKeysKeyConfigsConfigQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKeysKeyConfigsConfigMutationKey() {
  return ['keys', '/keys/{key}/configs/{config}', 'POST'] as const
}

export function getPostKeysKeyConfigsConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeysKeyConfigsConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).configs(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeysKeyConfigsConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeysKeyConfigsConfigMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKeysKeyConfigsConfigMutationKey() {
  return ['keys', '/keys/{key}/configs/{config}', 'DELETE'] as const
}

export function getDeleteKeysKeyConfigsConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeysKeyConfigsConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).configs(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKeysKeyConfigsConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKeysKeyConfigsConfigMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeysKeyDetailsQueryKey(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/details', params, keyArgs] as const
}

export function getKeysKeyDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKeysKeyDetailsQueryKey>
  >({
    queryKey: getKeysKeyDetailsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysKeyDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysKeyDetailsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeysKeyDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysKeyDetailsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKeysKeyLicenseesQueryKey(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/licensees', params, keyArgs] as const
}

export function getKeysKeyLicenseesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKeysKeyLicenseesQueryKey>
  >({
    queryKey: getKeysKeyLicenseesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .licensees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysKeyLicensees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyLicenseesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysKeyLicenseesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeysKeyLicensees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyLicenseesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysKeyLicenseesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKeysKeyLicenseesMutationKey() {
  return ['keys', '/keys/{key}/licensees', 'POST'] as const
}

export function getPostKeysKeyLicenseesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.keys>['licensees']['post']>[0]
      options?: Parameters<ReturnType<typeof client.keys>['licensees']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeysKeyLicenseesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).licensees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeysKeyLicensees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.keys>['licensees']['post']>[0]
          options?: Parameters<ReturnType<typeof client.keys>['licensees']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeysKeyLicenseesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeysKeyLicenseesLicenseeQueryKey(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/licensees/{licensee}', params, params2, keyArgs] as const
}

export function getKeysKeyLicenseesLicenseeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKeysKeyLicenseesLicenseeQueryKey>
  >({
    queryKey: getKeysKeyLicenseesLicenseeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .licensees(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysKeyLicenseesLicensee<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyLicenseesLicenseeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getKeysKeyLicenseesLicenseeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKeysKeyLicenseesLicensee<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyLicenseesLicenseeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getKeysKeyLicenseesLicenseeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutKeysKeyLicenseesLicenseeMutationKey() {
  return ['keys', '/keys/{key}/licensees/{licensee}', 'PUT'] as const
}

export function getPutKeysKeyLicenseesLicenseeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKeysKeyLicenseesLicenseeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).licensees(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKeysKeyLicenseesLicensee<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKeysKeyLicenseesLicenseeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKeysKeyLicenseesLicenseeMutationKey() {
  return ['keys', '/keys/{key}/licensees/{licensee}', 'DELETE'] as const
}

export function getDeleteKeysKeyLicenseesLicenseeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeysKeyLicenseesLicenseeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).licensees(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKeysKeyLicenseesLicensee<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  params2: Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKeysKeyLicenseesLicenseeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeysKeyLookupsQueryKey(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/lookups', params, keyArgs] as const
}

export function getKeysKeyLookupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKeysKeyLookupsQueryKey>
  >({
    queryKey: getKeysKeyLookupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .lookups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysKeyLookups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyLookupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysKeyLookupsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeysKeyLookups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyLookupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysKeyLookupsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKeysKeyUsageQueryKey(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/usage', params, keyArgs] as const
}

export function getKeysKeyUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKeysKeyUsageQueryKey>
  >({
    queryKey: getKeysKeyUsageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysKeyUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysKeyUsageQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeysKeyUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysKeyUsageQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPhoneNumbersQueryKey(options: Parameters<typeof client.phone_numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers', keyArgs] as const
}

export function getPhoneNumbersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(options: Parameters<typeof client.phone_numbers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersQueryKey>
  >({
    queryKey: getPhoneNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.phone_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPhoneNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePhoneNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.phone_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPhoneNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlacesQueryKey(options: Parameters<typeof client.places.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['places', '/places', keyArgs] as const
}

export function getPlacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.places.get>>['error'], null>,
>(options: Parameters<typeof client.places.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlacesQueryKey>
  >({
    queryKey: getPlacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.places.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlaces<
  TData = Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.places.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.places.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlaces<
  TData = Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.places.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.places.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostcodesPostcodeQueryKey(
  params: Parameters<typeof client.postcodes>[0],
  options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['postcodes', '/postcodes/{postcode}', params, keyArgs] as const
}

export function getPostcodesPostcodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.postcodes>[0],
  options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostcodesPostcodeQueryKey>
  >({
    queryKey: getPostcodesPostcodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postcodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostcodesPostcode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.postcodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostcodesPostcodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPostcodesPostcodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostcodesPostcode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.postcodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostcodesPostcodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPostcodesPostcodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUdprnUdprnQueryKey(
  params: Parameters<typeof client.udprn>[0],
  options?: Parameters<ReturnType<typeof client.udprn>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['udprn', '/udprn/{udprn}', params, keyArgs] as const
}

export function getUdprnUdprnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.udprn>[0],
  options?: Parameters<ReturnType<typeof client.udprn>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUdprnUdprnQueryKey>
  >({
    queryKey: getUdprnUdprnQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .udprn(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUdprnUdprn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.udprn>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUdprnUdprnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.udprn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUdprnUdprnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUdprnUdprn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.udprn>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUdprnUdprnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.udprn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUdprnUdprnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUmprnUmprnQueryKey(
  params: Parameters<typeof client.umprn>[0],
  options?: Parameters<ReturnType<typeof client.umprn>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['umprn', '/umprn/{umprn}', params, keyArgs] as const
}

export function getUmprnUmprnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.umprn>[0],
  options?: Parameters<ReturnType<typeof client.umprn>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUmprnUmprnQueryKey>
  >({
    queryKey: getUmprnUmprnQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .umprn(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUmprnUmprn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.umprn>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUmprnUmprnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.umprn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUmprnUmprnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUmprnUmprn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.umprn>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUmprnUmprnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.umprn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUmprnUmprnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
