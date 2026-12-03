import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.addresses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAddressesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAutocompleteAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete.addresses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.autocomplete.addresses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutocompleteAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.autocomplete.addresses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAutocompleteAddressesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAutocompleteAddressesAddressGbr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.autocomplete.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutocompleteAddressesAddressGbrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['gbr']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAutocompleteAddressesAddressGbrQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAutocompleteAddressesAddressUsa<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.autocomplete.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutocompleteAddressesAddressUsaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.autocomplete.addresses>['usa']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAutocompleteAddressesAddressUsaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostCleanseAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.cleanse.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCleanseAddressesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEmailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEmailsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createKeysKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeysKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeysKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createKeysKeyConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeysKeyConfigsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['configs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeysKeyConfigsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostKeysKeyConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKeysKeyConfigsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createKeysKeyConfigsConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.keys>[0],
  params2: () => Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeysKeyConfigsConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.keys>['configs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKeysKeyConfigsConfigQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostKeysKeyConfigsConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.keys>[0],
  params2: () => Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKeysKeyConfigsConfigMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteKeysKeyConfigsConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['configs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.keys>[0],
  params2: () => Parameters<ReturnType<typeof client.keys>['configs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteKeysKeyConfigsConfigMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createKeysKeyDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeysKeyDetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['details']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeysKeyDetailsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createKeysKeyLicensees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeysKeyLicenseesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['licensees']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeysKeyLicenseesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostKeysKeyLicensees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['licensees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKeysKeyLicenseesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createKeysKeyLicenseesLicensee<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.keys>[0],
  params2: () => Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeysKeyLicenseesLicenseeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.keys>['licensees']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKeysKeyLicenseesLicenseeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutKeysKeyLicenseesLicensee<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.keys>[0],
  params2: () => Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutKeysKeyLicenseesLicenseeMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteKeysKeyLicenseesLicensee<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.keys>['licensees']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.keys>[0],
  params2: () => Parameters<ReturnType<typeof client.keys>['licensees']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteKeysKeyLicenseesLicenseeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createKeysKeyLookups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['lookups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeysKeyLookupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['lookups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeysKeyLookupsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createKeysKeyUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeysKeyUsageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['usage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeysKeyUsageQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPhoneNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.phone_numbers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPhoneNumbersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPlaces<
  TData = Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.places.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.places.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.places.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlacesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostcodesPostcode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.postcodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postcodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostcodesPostcodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postcodes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPostcodesPostcodeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUdprnUdprn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.udprn>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.udprn>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUdprnUdprnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.udprn>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUdprnUdprnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUmprnUmprn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.umprn>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.umprn>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUmprnUmprnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.umprn>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUmprnUmprnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
