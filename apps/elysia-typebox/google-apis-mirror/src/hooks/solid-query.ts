import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getLocationsKey() {
  return ['locations'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getTimelineKey() {
  return ['timeline'] as const
}

export function getPostAccountsUserTokenAccountTypeAccountNameMutationKey() {
  return ['accounts', '/accounts/{userToken}/{accountType}/{accountName}', 'POST'] as const
}

export function getPostAccountsUserTokenAccountTypeAccountNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.accounts>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.accounts>>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.accounts>>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.accounts>>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsUserTokenAccountTypeAccountNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params)(params2)(params3).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountsUserTokenAccountTypeAccountName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.accounts>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.accounts>>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.accounts>>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.accounts>>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>>>['post']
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
    const mutationDefaults = getPostAccountsUserTokenAccountTypeAccountNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getContactsQueryKey() {
  return ['contacts', '/contacts'] as const
}

export function getContactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsQueryKey>
  >({
    queryKey: getContactsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getContactsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostContactsMutationKey() {
  return ['contacts', '/contacts', 'POST'] as const
}

export function getPostContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.post>[0]
      options?: Parameters<typeof client.contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.post>[0]
            options?: Parameters<typeof client.contacts.post>[1]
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
    const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getContactsIdQueryKey(params: Parameters<typeof client.contacts>[0]) {
  return ['contacts', '/contacts/{id}', params] as const
}

export function getContactsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsIdQueryKey>
  >({
    queryKey: getContactsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutContactsIdMutationKey() {
  return ['contacts', '/contacts/{id}', 'PUT'] as const
}

export function getPutContactsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutContactsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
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
    const mutationDefaults = getPutContactsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteContactsIdMutationKey() {
  return ['contacts', '/contacts/{id}', 'DELETE'] as const
}

export function getDeleteContactsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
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
    const mutationDefaults = getDeleteContactsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchContactsIdMutationKey() {
  return ['contacts', '/contacts/{id}', 'PATCH'] as const
}

export function getPatchContactsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchContactsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.contacts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.contacts>['patch']>[1]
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
    const mutationDefaults = getPatchContactsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLocationsQueryKey() {
  return ['locations', '/locations'] as const
}

export function getLocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocationsQueryKey>
  >({
    queryKey: getLocationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLocations<
  TData = Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLocationsIdQueryKey(params: Parameters<typeof client.locations>[0]) {
  return ['locations', '/locations/{id}', params] as const
}

export function getLocationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.locations>[0],
  options?: Parameters<ReturnType<typeof client.locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLocationsIdQueryKey>
  >({
    queryKey: getLocationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .locations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.locations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLocationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.locations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSettingsIdQueryKey(params: Parameters<typeof client.settings>[0]) {
  return ['settings', '/settings/{id}', params] as const
}

export function getSettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.settings>[0],
  options?: Parameters<ReturnType<typeof client.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsIdQueryKey>
  >({
    queryKey: getSettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.settings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSubscriptionsQueryKey() {
  return ['subscriptions', '/subscriptions'] as const
}

export function getSubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsQueryKey>
  >({
    queryKey: getSubscriptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSubscriptionsMutationKey() {
  return ['subscriptions', '/subscriptions', 'POST'] as const
}

export function getPostSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscriptions.post>[0]
      options?: Parameters<typeof client.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subscriptions.post>[0]
            options?: Parameters<typeof client.subscriptions.post>[1]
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
    const mutationDefaults = getPostSubscriptionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSubscriptionsIdMutationKey() {
  return ['subscriptions', '/subscriptions/{id}', 'PUT'] as const
}

export function getPutSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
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
    const mutationDefaults = getPutSubscriptionsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSubscriptionsIdMutationKey() {
  return ['subscriptions', '/subscriptions/{id}', 'DELETE'] as const
}

export function getDeleteSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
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
    const mutationDefaults = getDeleteSubscriptionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTimelineQueryKey(options?: Parameters<typeof client.timeline.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeline', '/timeline', keyArgs] as const
}

export function getTimelineQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.get>>['error'], null>,
>(options?: Parameters<typeof client.timeline.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimelineQueryKey>
  >({
    queryKey: getTimelineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.timeline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTimeline<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTimelineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeline.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTimelineQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTimelineMutationKey() {
  return ['timeline', '/timeline', 'POST'] as const
}

export function getPostTimelineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.timeline.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.timeline.post>[0]
      options?: Parameters<typeof client.timeline.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.timeline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTimeline<
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.timeline.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.timeline.post>[0]
            options?: Parameters<typeof client.timeline.post>[1]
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
    const mutationDefaults = getPostTimelineMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTimelineIdQueryKey(params: Parameters<typeof client.timeline>[0]) {
  return ['timeline', '/timeline/{id}', params] as const
}

export function getTimelineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.timeline>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.timeline>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.timeline>[0],
  options?: Parameters<ReturnType<typeof client.timeline>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.timeline>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimelineIdQueryKey>
  >({
    queryKey: getTimelineIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .timeline(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTimelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.timeline>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.timeline>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.timeline>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timeline>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTimelineIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.timeline>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTimelineIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTimelineIdMutationKey() {
  return ['timeline', '/timeline/{id}', 'PUT'] as const
}

export function getPutTimelineIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.timeline>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.timeline>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.timeline>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.timeline>['put']>[0]
      options?: Parameters<ReturnType<typeof client.timeline>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTimelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.timeline(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTimelineId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.timeline>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.timeline>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timeline>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.timeline>['put']>[0]
            options?: Parameters<ReturnType<typeof client.timeline>['put']>[1]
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
    const mutationDefaults = getPutTimelineIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTimelineIdMutationKey() {
  return ['timeline', '/timeline/{id}', 'DELETE'] as const
}

export function getDeleteTimelineIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timeline>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.timeline>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.timeline>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.timeline>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.timeline>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTimelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.timeline(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTimelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timeline>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.timeline>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timeline>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.timeline>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.timeline>['delete']>[1]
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
    const mutationDefaults = getDeleteTimelineIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchTimelineIdMutationKey() {
  return ['timeline', '/timeline/{id}', 'PATCH'] as const
}

export function getPatchTimelineIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.timeline>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.timeline>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.timeline>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.timeline>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.timeline>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTimelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.timeline(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchTimelineId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.timeline>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.timeline>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timeline>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.timeline>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.timeline>['patch']>[1]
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
    const mutationDefaults = getPatchTimelineIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTimelineItemIdAttachmentsQueryKey(
  params: Parameters<typeof client.timeline>[0],
) {
  return ['timeline', '/timeline/{itemId}/attachments', params] as const
}

export function getTimelineItemIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.timeline>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timeline>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.timeline>[0],
  options?: Parameters<ReturnType<typeof client.timeline>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.timeline>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimelineItemIdAttachmentsQueryKey>
  >({
    queryKey: getTimelineItemIdAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .timeline(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTimelineItemIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.timeline>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timeline>['attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.timeline>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timeline>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTimelineItemIdAttachmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.timeline>['attachments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTimelineItemIdAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostTimelineItemIdAttachmentsMutationKey() {
  return ['timeline', '/timeline/{itemId}/attachments', 'POST'] as const
}

export function getPostTimelineItemIdAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timeline>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.timeline>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.timeline>['attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.timeline>['attachments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.timeline>['attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimelineItemIdAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.timeline(params).attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTimelineItemIdAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timeline>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.timeline>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timeline>['attachments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.timeline>['attachments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.timeline>['attachments']['post']>[1]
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
    const mutationDefaults = getPostTimelineItemIdAttachmentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTimelineItemIdAttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.timeline>[0],
  params2: Parameters<ReturnType<typeof client.timeline>['attachments']>[0],
) {
  return ['timeline', '/timeline/{itemId}/attachments/{attachmentId}', params, params2] as const
}

export function getTimelineItemIdAttachmentsAttachmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.timeline>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.timeline>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.timeline>[0],
  params2: Parameters<ReturnType<typeof client.timeline>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.timeline>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.timeline>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimelineItemIdAttachmentsAttachmentIdQueryKey>
  >({
    queryKey: getTimelineItemIdAttachmentsAttachmentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .timeline(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTimelineItemIdAttachmentsAttachmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.timeline>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.timeline>['attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.timeline>[0],
  params2: () => Parameters<ReturnType<typeof client.timeline>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.timeline>['attachments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTimelineItemIdAttachmentsAttachmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.timeline>['attachments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTimelineItemIdAttachmentsAttachmentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteTimelineItemIdAttachmentsAttachmentIdMutationKey() {
  return ['timeline', '/timeline/{itemId}/attachments/{attachmentId}', 'DELETE'] as const
}

export function getDeleteTimelineItemIdAttachmentsAttachmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.timeline>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.timeline>[0],
  params2: Parameters<ReturnType<typeof client.timeline>['attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.timeline>['attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.timeline>['attachments']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.timeline>['attachments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTimelineItemIdAttachmentsAttachmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .timeline(params)
        .attachments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTimelineItemIdAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.timeline>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.timeline>[0],
  params2: () => Parameters<ReturnType<typeof client.timeline>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.timeline>['attachments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.timeline>['attachments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.timeline>['attachments']>['delete']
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
    const mutationDefaults = getDeleteTimelineItemIdAttachmentsAttachmentIdMutationOptions<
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
