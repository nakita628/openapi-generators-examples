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

export function getAddressesQueryOptions(options: Parameters<typeof client.addresses.get>[0]) {
  return {
    queryKey: getAddressesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.addresses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
          ReturnType<typeof getAddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAddressesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.addresses.get({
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

export function getAutocompleteAddressesQueryKey(
  options?: Parameters<typeof client.autocomplete.addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['autocomplete', '/autocomplete/addresses', keyArgs] as const
}

export function getAutocompleteAddressesQueryOptions(
  options?: Parameters<typeof client.autocomplete.addresses.get>[0],
) {
  return {
    queryKey: getAutocompleteAddressesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.autocomplete.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutocompleteAddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.autocomplete.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutocompleteAddressesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.autocomplete.addresses.get({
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

export function getAutocompleteAddressesAddressGbrQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.autocomplete.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'autocomplete',
    '/autocomplete/addresses/{address}/gbr',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAutocompleteAddressesAddressGbrQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.autocomplete.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>[0],
) {
  return {
    queryKey: computed(() => getAutocompleteAddressesAddressGbrQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.autocomplete
        .addresses(toValue(params))
        .gbr.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.autocomplete.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutocompleteAddressesAddressGbrQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAutocompleteAddressesAddressGbrQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.autocomplete
          .addresses(toValue(params))
          .gbr.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAutocompleteAddressesAddressUsaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.autocomplete.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'autocomplete',
    '/autocomplete/addresses/{address}/usa',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAutocompleteAddressesAddressUsaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.autocomplete.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>[0],
) {
  return {
    queryKey: computed(() => getAutocompleteAddressesAddressUsaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.autocomplete
        .addresses(toValue(params))
        .usa.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.autocomplete.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutocompleteAddressesAddressUsaQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAutocompleteAddressesAddressUsaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.autocomplete
          .addresses(toValue(params))
          .usa.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cleanse.addresses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cleanse.addresses.post>[0]
            options?: Parameters<typeof client.cleanse.addresses.post>[1]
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

export function getEmailsQueryOptions(options: Parameters<typeof client.emails.get>[0]) {
  return {
    queryKey: getEmailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.emails.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
          ReturnType<typeof getEmailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.emails.get({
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

export function getKeysKeyQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>) {
  return ['keys', '/keys/{key}', toValue(params)] as const
}

export function getKeysKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['get']>[0],
) {
  return {
    queryKey: computed(() => getKeysKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .keys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKeysKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeysKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKeysKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .keys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKeysKeyConfigsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/configs', toValue(params), keyArgs] as const
}

export function getKeysKeyConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0],
) {
  return {
    queryKey: computed(() => getKeysKeyConfigsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .keys(toValue(params))
        .configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeysKeyConfigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKeysKeyConfigsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .keys(toValue(params))
          .configs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>) {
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
      const { data, error } = await client.keys(toValue(params)).configs.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['configs']>[0]>,
) {
  return ['keys', '/keys/{key}/configs/{config}', toValue(params), toValue(params2)] as const
}

export function getKeysKeyConfigsConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['configs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getKeysKeyConfigsConfigQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .keys(toValue(params))
        .configs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['configs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeysKeyConfigsConfigQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getKeysKeyConfigsConfigQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .keys(toValue(params))
          .configs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['configs']>[0]>,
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
      const { data, error } = await client
        .keys(toValue(params))
        .configs(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['configs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['configs']>[0]>,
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
      const { data, error } = await client
        .keys(toValue(params))
        .configs(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['configs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/details', toValue(params), keyArgs] as const
}

export function getKeysKeyDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0],
) {
  return {
    queryKey: computed(() => getKeysKeyDetailsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .keys(toValue(params))
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeysKeyDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKeysKeyDetailsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .keys(toValue(params))
          .details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKeysKeyLicenseesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/licensees', toValue(params), keyArgs] as const
}

export function getKeysKeyLicenseesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0],
) {
  return {
    queryKey: computed(() => getKeysKeyLicenseesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .keys(toValue(params))
        .licensees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeysKeyLicenseesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKeysKeyLicenseesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .keys(toValue(params))
          .licensees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>) {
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
      const { data, error } = await client.keys(toValue(params)).licensees.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['licensees']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'keys',
    '/keys/{key}/licensees/{licensee}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getKeysKeyLicenseesLicenseeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['licensees']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>[0],
) {
  return {
    queryKey: computed(() => getKeysKeyLicenseesLicenseeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .keys(toValue(params))
        .licensees(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['licensees']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeysKeyLicenseesLicenseeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getKeysKeyLicenseesLicenseeQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .keys(toValue(params))
          .licensees(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['licensees']>[0]>,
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
      const { data, error } = await client
        .keys(toValue(params))
        .licensees(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['licensees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['licensees']>[0]>,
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
      const { data, error } = await client
        .keys(toValue(params))
        .licensees(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.keys>['licensees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/lookups', toValue(params), keyArgs] as const
}

export function getKeysKeyLookupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0],
) {
  return {
    queryKey: computed(() => getKeysKeyLookupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .keys(toValue(params))
        .lookups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeysKeyLookupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKeysKeyLookupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .keys(toValue(params))
          .lookups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKeysKeyUsageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/{key}/usage', toValue(params), keyArgs] as const
}

export function getKeysKeyUsageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0],
) {
  return {
    queryKey: computed(() => getKeysKeyUsageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .keys(toValue(params))
        .usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeysKeyUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKeysKeyUsageQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .keys(toValue(params))
          .usage.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneNumbersQueryKey(options: Parameters<typeof client.phone_numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers', keyArgs] as const
}

export function getPhoneNumbersQueryOptions(
  options: Parameters<typeof client.phone_numbers.get>[0],
) {
  return {
    queryKey: getPhoneNumbersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
          ReturnType<typeof getPhoneNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.phone_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneNumbersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_numbers.get({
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

export function getPlacesQueryKey(options: Parameters<typeof client.places.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['places', '/places', keyArgs] as const
}

export function getPlacesQueryOptions(options: Parameters<typeof client.places.get>[0]) {
  return {
    queryKey: getPlacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.places.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlaces<
  TData = Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.places.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
          ReturnType<typeof getPlacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.places.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.places.get({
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

export function getPostcodesPostcodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.postcodes>[0]>,
  options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['postcodes', '/postcodes/{postcode}', toValue(params), keyArgs] as const
}

export function getPostcodesPostcodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postcodes>[0]>,
  options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getPostcodesPostcodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postcodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePostcodesPostcode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.postcodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostcodesPostcodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPostcodesPostcodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postcodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUdprnUdprnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.udprn>[0]>,
  options?: Parameters<ReturnType<typeof client.udprn>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['udprn', '/udprn/{udprn}', toValue(params), keyArgs] as const
}

export function getUdprnUdprnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.udprn>[0]>,
  options?: Parameters<ReturnType<typeof client.udprn>['get']>[0],
) {
  return {
    queryKey: computed(() => getUdprnUdprnQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .udprn(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUdprnUdprn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.udprn>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUdprnUdprnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.udprn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUdprnUdprnQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .udprn(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUmprnUmprnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.umprn>[0]>,
  options?: Parameters<ReturnType<typeof client.umprn>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['umprn', '/umprn/{umprn}', toValue(params), keyArgs] as const
}

export function getUmprnUmprnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.umprn>[0]>,
  options?: Parameters<ReturnType<typeof client.umprn>['get']>[0],
) {
  return {
    queryKey: computed(() => getUmprnUmprnQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .umprn(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUmprnUmprn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.umprn>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUmprnUmprnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.umprn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUmprnUmprnQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .umprn(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
