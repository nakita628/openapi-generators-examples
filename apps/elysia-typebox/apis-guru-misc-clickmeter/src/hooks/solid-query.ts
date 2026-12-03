import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getAggregatedKey() {
  return ['aggregated'] as const
}

export function getClickstreamKey() {
  return ['clickstream'] as const
}

export function getConversionsKey() {
  return ['conversions'] as const
}

export function getDatapointsKey() {
  return ['datapoints'] as const
}

export function getDomainsKey() {
  return ['domains'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getHitsKey() {
  return ['hits'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getRetargetingKey() {
  return ['retargeting'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAccountMutationKey() {
  return ['account', '/account', 'POST'] as const
}

export function getPostAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.post>[0]
      options?: Parameters<typeof client.account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.post>[0]
            options?: Parameters<typeof client.account.post>[1]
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
    const mutationDefaults = getPostAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountDomainwhitelistQueryKey(
  options?: Parameters<typeof client.account.domainwhitelist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/domainwhitelist', keyArgs] as const
}

export function getAccountDomainwhitelistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.domainwhitelist.get>>['error'], null>,
>(options?: Parameters<typeof client.account.domainwhitelist.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountDomainwhitelistQueryKey>
  >({
    queryKey: getAccountDomainwhitelistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.domainwhitelist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountDomainwhitelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.domainwhitelist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountDomainwhitelistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.domainwhitelist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountDomainwhitelistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAccountDomainwhitelistMutationKey() {
  return ['account', '/account/domainwhitelist', 'POST'] as const
}

export function getPostAccountDomainwhitelistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.domainwhitelist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.domainwhitelist.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.domainwhitelist.post>[0]
      options?: Parameters<typeof client.account.domainwhitelist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountDomainwhitelistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.domainwhitelist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountDomainwhitelist<
  TError = Exclude<Awaited<ReturnType<typeof client.account.domainwhitelist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.domainwhitelist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.domainwhitelist.post>[0]
            options?: Parameters<typeof client.account.domainwhitelist.post>[1]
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
    const mutationDefaults = getPostAccountDomainwhitelistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAccountDomainwhitelistWhitelistIdMutationKey() {
  return ['account', '/account/domainwhitelist/{whitelistId}', 'DELETE'] as const
}

export function getDeleteAccountDomainwhitelistWhitelistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.domainwhitelist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.domainwhitelist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.domainwhitelist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.domainwhitelist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.domainwhitelist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountDomainwhitelistWhitelistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.domainwhitelist(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountDomainwhitelistWhitelistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.domainwhitelist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.domainwhitelist>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.domainwhitelist>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.account.domainwhitelist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.account.domainwhitelist>['delete']>[1]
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
    const mutationDefaults = getDeleteAccountDomainwhitelistWhitelistIdMutationOptions<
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

export function getAccountGuestsQueryKey(
  options?: Parameters<typeof client.account.guests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/guests', keyArgs] as const
}

export function getAccountGuestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.get>>['error'], null>,
>(options?: Parameters<typeof client.account.guests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGuestsQueryKey>
  >({
    queryKey: getAccountGuestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.guests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountGuests<
  TData = Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountGuestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.guests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountGuestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAccountGuestsMutationKey() {
  return ['account', '/account/guests', 'POST'] as const
}

export function getPostAccountGuestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.guests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.guests.post>[0]
      options?: Parameters<typeof client.account.guests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountGuestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.guests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountGuests<
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.guests.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.guests.post>[0]
            options?: Parameters<typeof client.account.guests.post>[1]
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
    const mutationDefaults = getPostAccountGuestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountGuestsCountQueryKey(
  options?: Parameters<typeof client.account.guests.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/guests/count', keyArgs] as const
}

export function getAccountGuestsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.guests.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.count.get>>['error'], null>,
>(options?: Parameters<typeof client.account.guests.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.guests.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGuestsCountQueryKey>
  >({
    queryKey: getAccountGuestsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.guests.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountGuestsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.guests.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.guests.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountGuestsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.guests.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountGuestsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAccountGuestsGuestIdQueryKey(
  params: Parameters<typeof client.account.guests>[0],
) {
  return ['account', '/account/guests/{guestId}', params] as const
}

export function getAccountGuestsGuestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: Parameters<ReturnType<typeof client.account.guests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGuestsGuestIdQueryKey>
  >({
    queryKey: getAccountGuestsGuestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .guests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountGuestsGuestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.guests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountGuestsGuestIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.guests>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountGuestsGuestIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAccountGuestsGuestIdMutationKey() {
  return ['account', '/account/guests/{guestId}', 'POST'] as const
}

export function getPostAccountGuestsGuestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.guests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.guests>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.guests>['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.guests>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountGuestsGuestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.guests(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountGuestsGuestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.guests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.guests>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.account.guests>['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.guests>['post']>[1]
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
    const mutationDefaults = getPostAccountGuestsGuestIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAccountGuestsGuestIdMutationKey() {
  return ['account', '/account/guests/{guestId}', 'DELETE'] as const
}

export function getDeleteAccountGuestsGuestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.guests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.guests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.guests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.guests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountGuestsGuestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.guests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountGuestsGuestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.guests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.guests>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.account.guests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.account.guests>['delete']>[1]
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
    const mutationDefaults = getDeleteAccountGuestsGuestIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountGuestsGuestIdPermissionsQueryKey(
  params: Parameters<typeof client.account.guests>[0],
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/guests/{guestId}/permissions', params, keyArgs] as const
}

export function getAccountGuestsGuestIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGuestsGuestIdPermissionsQueryKey>
  >({
    queryKey: getAccountGuestsGuestIdPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .guests(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountGuestsGuestIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.guests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountGuestsGuestIdPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountGuestsGuestIdPermissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountGuestsGuestIdPermissionsCountQueryKey(
  params: Parameters<typeof client.account.guests>[0],
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/guests/{guestId}/permissions/count', params, keyArgs] as const
}

export function getAccountGuestsGuestIdPermissionsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGuestsGuestIdPermissionsCountQueryKey>
  >({
    queryKey: getAccountGuestsGuestIdPermissionsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .guests(params)
        .permissions.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountGuestsGuestIdPermissionsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.account.guests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountGuestsGuestIdPermissionsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountGuestsGuestIdPermissionsCountQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutAccountGuestsGuestIdTypePermissionsPatchMutationKey() {
  return ['account', '/account/guests/{guestId}/{type}/permissions/patch', 'PUT'] as const
}

export function getPutAccountGuestsGuestIdTypePermissionsPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.guests>[0],
  params2: Parameters<ReturnType<typeof client.account.guests>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountGuestsGuestIdTypePermissionsPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .guests(params)(params2)
        .permissions.patch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAccountGuestsGuestIdTypePermissionsPatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.guests>[0],
  params2: () => Parameters<ReturnType<typeof client.account.guests>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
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
    const mutationDefaults = getPutAccountGuestsGuestIdTypePermissionsPatchMutationOptions<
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

export function getPostAccountGuestsGuestIdTypePermissionsPatchMutationKey() {
  return ['account', '/account/guests/{guestId}/{type}/permissions/patch', 'POST'] as const
}

export function getPostAccountGuestsGuestIdTypePermissionsPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.guests>[0],
  params2: Parameters<ReturnType<typeof client.account.guests>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountGuestsGuestIdTypePermissionsPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .guests(params)(params2)
        .permissions.patch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountGuestsGuestIdTypePermissionsPatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.guests>[0],
  params2: () => Parameters<ReturnType<typeof client.account.guests>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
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
    const mutationDefaults = getPostAccountGuestsGuestIdTypePermissionsPatchMutationOptions<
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

export function getAccountIpblacklistQueryKey(
  options?: Parameters<typeof client.account.ipblacklist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/ipblacklist', keyArgs] as const
}

export function getAccountIpblacklistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.ipblacklist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.ipblacklist.get>>['error'], null>,
>(options?: Parameters<typeof client.account.ipblacklist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.ipblacklist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIpblacklistQueryKey>
  >({
    queryKey: getAccountIpblacklistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.ipblacklist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountIpblacklist<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.ipblacklist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.ipblacklist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.ipblacklist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountIpblacklistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.ipblacklist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountIpblacklistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAccountIpblacklistMutationKey() {
  return ['account', '/account/ipblacklist', 'POST'] as const
}

export function getPostAccountIpblacklistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.ipblacklist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.ipblacklist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.ipblacklist.post>[0]
      options?: Parameters<typeof client.account.ipblacklist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIpblacklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.ipblacklist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountIpblacklist<
  TError = Exclude<Awaited<ReturnType<typeof client.account.ipblacklist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.ipblacklist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.ipblacklist.post>[0]
            options?: Parameters<typeof client.account.ipblacklist.post>[1]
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
    const mutationDefaults = getPostAccountIpblacklistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAccountIpblacklistBlacklistIdMutationKey() {
  return ['account', '/account/ipblacklist/{blacklistId}', 'DELETE'] as const
}

export function getDeleteAccountIpblacklistBlacklistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.ipblacklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.ipblacklist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.ipblacklist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.ipblacklist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.ipblacklist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountIpblacklistBlacklistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.ipblacklist(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountIpblacklistBlacklistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.ipblacklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account.ipblacklist>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.ipblacklist>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.account.ipblacklist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.account.ipblacklist>['delete']>[1]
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
    const mutationDefaults = getDeleteAccountIpblacklistBlacklistIdMutationOptions<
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

export function getAccountPlanQueryKey() {
  return ['account', '/account/plan'] as const
}

export function getAccountPlanQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.plan.get>>['error'], null>,
>(options?: Parameters<typeof client.account.plan.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountPlanQueryKey>
  >({
    queryKey: getAccountPlanQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountPlan<
  TData = Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.plan.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountPlanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.plan.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountPlanQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAggregatedQueryKey(options: Parameters<typeof client.aggregated.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated', keyArgs] as const
}

export function getAggregatedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.get>>['error'], null>,
>(options: Parameters<typeof client.aggregated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAggregatedQueryKey>
  >({
    queryKey: getAggregatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAggregated<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAggregatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAggregatedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAggregatedListQueryKey(
  options: Parameters<typeof client.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/list', keyArgs] as const
}

export function getAggregatedListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.list.get>>['error'], null>,
>(options: Parameters<typeof client.aggregated.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAggregatedListQueryKey>
  >({
    queryKey: getAggregatedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAggregatedList<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.list.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAggregatedListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAggregatedListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAggregatedSummaryConversionsQueryKey(
  options: Parameters<typeof client.aggregated.summary.conversions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/summary/conversions', keyArgs] as const
}

export function getAggregatedSummaryConversionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.aggregated.summary.conversions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAggregatedSummaryConversionsQueryKey>
  >({
    queryKey: getAggregatedSummaryConversionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregated.summary.conversions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAggregatedSummaryConversions<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAggregatedSummaryConversionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.summary.conversions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAggregatedSummaryConversionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAggregatedSummaryDatapointsQueryKey(
  options: Parameters<typeof client.aggregated.summary.datapoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/summary/datapoints', keyArgs] as const
}

export function getAggregatedSummaryDatapointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.aggregated.summary.datapoints.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAggregatedSummaryDatapointsQueryKey>
  >({
    queryKey: getAggregatedSummaryDatapointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregated.summary.datapoints.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAggregatedSummaryDatapoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAggregatedSummaryDatapointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.summary.datapoints.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAggregatedSummaryDatapointsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAggregatedSummaryGroupsQueryKey(
  options: Parameters<typeof client.aggregated.summary.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/summary/groups', keyArgs] as const
}

export function getAggregatedSummaryGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>['error'], null>,
>(options: Parameters<typeof client.aggregated.summary.groups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAggregatedSummaryGroupsQueryKey>
  >({
    queryKey: getAggregatedSummaryGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregated.summary.groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAggregatedSummaryGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAggregatedSummaryGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.summary.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAggregatedSummaryGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getClickstreamQueryKey(options?: Parameters<typeof client.clickstream.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clickstream', '/clickstream', keyArgs] as const
}

export function getClickstreamQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clickstream.get>>['error'], null>,
>(options?: Parameters<typeof client.clickstream.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClickstreamQueryKey>
  >({
    queryKey: getClickstreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clickstream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClickstream<
  TData = Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clickstream.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getClickstreamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clickstream.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClickstreamQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConversionsQueryKey(options?: Parameters<typeof client.conversions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions', keyArgs] as const
}

export function getConversionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.get>>['error'], null>,
>(options?: Parameters<typeof client.conversions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsQueryKey>
  >({
    queryKey: getConversionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConversions<
  TData = Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConversionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostConversionsMutationKey() {
  return ['conversions', '/conversions', 'POST'] as const
}

export function getPostConversionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversions.post>[0]
      options?: Parameters<typeof client.conversions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConversions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.conversions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.conversions.post>[0]
            options?: Parameters<typeof client.conversions.post>[1]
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
    const mutationDefaults = getPostConversionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConversionsAggregatedListQueryKey(
  options: Parameters<typeof client.conversions.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/aggregated/list', keyArgs] as const
}

export function getConversionsAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.conversions.aggregated.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsAggregatedListQueryKey>
  >({
    queryKey: getConversionsAggregatedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversions.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConversionsAggregatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversionsAggregatedListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversions.aggregated.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConversionsAggregatedListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConversionsCountQueryKey(
  options?: Parameters<typeof client.conversions.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/count', keyArgs] as const
}

export function getConversionsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversions.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.count.get>>['error'], null>,
>(options?: Parameters<typeof client.conversions.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversions.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsCountQueryKey>
  >({
    queryKey: getConversionsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversions.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConversionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversions.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversions.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversionsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversions.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversionsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConversionsConversionIdQueryKey(
  params: Parameters<typeof client.conversions>[0],
) {
  return ['conversions', '/conversions/{conversionId}', params] as const
}

export function getConversionsConversionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: Parameters<ReturnType<typeof client.conversions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdQueryKey>
  >({
    queryKey: getConversionsConversionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConversionsConversionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversionsConversionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversionsConversionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostConversionsConversionIdMutationKey() {
  return ['conversions', '/conversions/{conversionId}', 'POST'] as const
}

export function getPostConversionsConversionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversionsConversionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConversionsConversionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversions>['post']>[0]
            options?: Parameters<ReturnType<typeof client.conversions>['post']>[1]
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
    const mutationDefaults = getPostConversionsConversionIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteConversionsConversionIdMutationKey() {
  return ['conversions', '/conversions/{conversionId}', 'DELETE'] as const
}

export function getDeleteConversionsConversionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversionsConversionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteConversionsConversionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.conversions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.conversions>['delete']>[1]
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
    const mutationDefaults = getDeleteConversionsConversionIdMutationOptions<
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

export function getConversionsConversionIdAggregatedQueryKey(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/aggregated', params, keyArgs] as const
}

export function getConversionsConversionIdAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdAggregatedQueryKey>
  >({
    queryKey: getConversionsConversionIdAggregatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .aggregated.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConversionsConversionIdAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversionsConversionIdAggregatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversions>['aggregated']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConversionsConversionIdAggregatedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getConversionsConversionIdAggregatedListQueryKey(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/aggregated/list', params, keyArgs] as const
}

export function getConversionsConversionIdAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdAggregatedListQueryKey>
  >({
    queryKey: getConversionsConversionIdAggregatedListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .aggregated.list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConversionsConversionIdAggregatedList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversionsConversionIdAggregatedListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversions>['aggregated']['list']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConversionsConversionIdAggregatedListQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getConversionsConversionIdDatapointsQueryKey(
  params: Parameters<typeof client.conversions>[0],
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/datapoints', params, keyArgs] as const
}

export function getConversionsConversionIdDatapointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdDatapointsQueryKey>
  >({
    queryKey: getConversionsConversionIdDatapointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConversionsConversionIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversionsConversionIdDatapointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversionsConversionIdDatapointsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutConversionsConversionIdDatapointsBatchPatchMutationKey() {
  return ['conversions', '/conversions/{conversionId}/datapoints/batch/patch', 'PUT'] as const
}

export function getPutConversionsConversionIdDatapointsBatchPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversionsConversionIdDatapointsBatchPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversions(params)
        .datapoints.batch.patch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutConversionsConversionIdDatapointsBatchPatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']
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
    const mutationDefaults = getPutConversionsConversionIdDatapointsBatchPatchMutationOptions<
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

export function getConversionsConversionIdDatapointsCountQueryKey(
  params: Parameters<typeof client.conversions>[0],
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/datapoints/count', params, keyArgs] as const
}

export function getConversionsConversionIdDatapointsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdDatapointsCountQueryKey>
  >({
    queryKey: getConversionsConversionIdDatapointsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConversionsConversionIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversionsConversionIdDatapointsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversionsConversionIdDatapointsCountQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutConversionsConversionIdDatapointsPatchMutationKey() {
  return ['conversions', '/conversions/{conversionId}/datapoints/patch', 'PUT'] as const
}

export function getPutConversionsConversionIdDatapointsPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversionsConversionIdDatapointsPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversions(params).datapoints.patch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutConversionsConversionIdDatapointsPatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.conversions>['datapoints']['patch']['put']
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
    const mutationDefaults = getPutConversionsConversionIdDatapointsPatchMutationOptions<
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

export function getConversionsConversionIdHitsQueryKey(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['hits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/hits', params, keyArgs] as const
}

export function getConversionsConversionIdHitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['hits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdHitsQueryKey>
  >({
    queryKey: getConversionsConversionIdHitsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .hits.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConversionsConversionIdHits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversionsConversionIdHitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversions>['hits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConversionsConversionIdHitsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutConversionsConversionIdNotesMutationKey() {
  return ['conversions', '/conversions/{conversionId}/notes', 'PUT'] as const
}

export function getPutConversionsConversionIdNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['notes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversions>['notes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversions>['notes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversionsConversionIdNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversions(params).notes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutConversionsConversionIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['notes']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversions>['notes']['put']>[0]
            options?: Parameters<ReturnType<typeof client.conversions>['notes']['put']>[1]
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
    const mutationDefaults = getPutConversionsConversionIdNotesMutationOptions<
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

export function getDatapointsQueryKey(options?: Parameters<typeof client.datapoints.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints', keyArgs] as const
}

export function getDatapointsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.get>>['error'], null>,
>(options?: Parameters<typeof client.datapoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsQueryKey>
  >({
    queryKey: getDatapointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datapoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDatapoints<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDatapointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datapoints.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDatapointsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDatapointsMutationKey() {
  return ['datapoints', '/datapoints', 'POST'] as const
}

export function getPostDatapointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datapoints.post>[0]
      options?: Parameters<typeof client.datapoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatapointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDatapoints<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.datapoints.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.datapoints.post>[0]
            options?: Parameters<typeof client.datapoints.post>[1]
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
    const mutationDefaults = getPostDatapointsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatapointsAggregatedQueryKey(
  options: Parameters<typeof client.datapoints.aggregated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/aggregated', keyArgs] as const
}

export function getDatapointsAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.datapoints.aggregated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.aggregated.get>>['error'], null>,
>(options: Parameters<typeof client.datapoints.aggregated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.aggregated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsAggregatedQueryKey>
  >({
    queryKey: getDatapointsAggregatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datapoints.aggregated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDatapointsAggregated<
  TData = Extract<
    Awaited<ReturnType<typeof client.datapoints.aggregated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.aggregated.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.datapoints.aggregated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatapointsAggregatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.datapoints.aggregated.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDatapointsAggregatedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDatapointsAggregatedListQueryKey(
  options: Parameters<typeof client.datapoints.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/aggregated/list', keyArgs] as const
}

export function getDatapointsAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.datapoints.aggregated.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsAggregatedListQueryKey>
  >({
    queryKey: getDatapointsAggregatedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datapoints.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDatapointsAggregatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatapointsAggregatedListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.datapoints.aggregated.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDatapointsAggregatedListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutDatapointsBatchMutationKey() {
  return ['datapoints', '/datapoints/batch', 'PUT'] as const
}

export function getPutDatapointsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datapoints.batch.put>[0]
      options?: Parameters<typeof client.datapoints.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatapointsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDatapointsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.datapoints.batch.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.datapoints.batch.put>[0]
            options?: Parameters<typeof client.datapoints.batch.put>[1]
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
    const mutationDefaults = getPutDatapointsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDatapointsBatchMutationKey() {
  return ['datapoints', '/datapoints/batch', 'POST'] as const
}

export function getPostDatapointsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datapoints.batch.post>[0]
      options?: Parameters<typeof client.datapoints.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatapointsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDatapointsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.datapoints.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.datapoints.batch.post>[0]
            options?: Parameters<typeof client.datapoints.batch.post>[1]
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
    const mutationDefaults = getPostDatapointsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDatapointsBatchMutationKey() {
  return ['datapoints', '/datapoints/batch', 'DELETE'] as const
}

export function getDeleteDatapointsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.batch.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datapoints.batch.delete>[0]
      options?: Parameters<typeof client.datapoints.batch.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatapointsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDatapointsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.datapoints.batch.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.datapoints.batch.delete>[0]
            options?: Parameters<typeof client.datapoints.batch.delete>[1]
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
    const mutationDefaults = getDeleteDatapointsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatapointsCountQueryKey(
  options?: Parameters<typeof client.datapoints.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/count', keyArgs] as const
}

export function getDatapointsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.count.get>>['error'], null>,
>(options?: Parameters<typeof client.datapoints.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsCountQueryKey>
  >({
    queryKey: getDatapointsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datapoints.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDatapointsCount<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDatapointsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datapoints.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDatapointsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDatapointsIdQueryKey(params: Parameters<typeof client.datapoints>[0]) {
  return ['datapoints', '/datapoints/{id}', params] as const
}

export function getDatapointsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datapoints>[0],
  options?: Parameters<ReturnType<typeof client.datapoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsIdQueryKey>
  >({
    queryKey: getDatapointsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datapoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDatapointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.datapoints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatapointsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datapoints>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDatapointsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostDatapointsIdMutationKey() {
  return ['datapoints', '/datapoints/{id}', 'POST'] as const
}

export function getPostDatapointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datapoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datapoints>['post']>[0]
      options?: Parameters<ReturnType<typeof client.datapoints>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatapointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDatapointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.datapoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.datapoints>['post']>[0]
            options?: Parameters<ReturnType<typeof client.datapoints>['post']>[1]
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
    const mutationDefaults = getPostDatapointsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDatapointsIdMutationKey() {
  return ['datapoints', '/datapoints/{id}', 'DELETE'] as const
}

export function getDeleteDatapointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datapoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datapoints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.datapoints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatapointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDatapointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.datapoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.datapoints>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.datapoints>['delete']>[1]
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
    const mutationDefaults = getDeleteDatapointsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatapointsIdAggregatedQueryKey(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/{id}/aggregated', params, keyArgs] as const
}

export function getDatapointsIdAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsIdAggregatedQueryKey>
  >({
    queryKey: getDatapointsIdAggregatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datapoints(params)
        .aggregated.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDatapointsIdAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.datapoints>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatapointsIdAggregatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDatapointsIdAggregatedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDatapointsIdAggregatedListQueryKey(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/{id}/aggregated/list', params, keyArgs] as const
}

export function getDatapointsIdAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsIdAggregatedListQueryKey>
  >({
    queryKey: getDatapointsIdAggregatedListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datapoints(params)
        .aggregated.list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDatapointsIdAggregatedList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.datapoints>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatapointsIdAggregatedListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDatapointsIdAggregatedListQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDatapointsIdFavouriteMutationKey() {
  return ['datapoints', '/datapoints/{id}/favourite', 'PUT'] as const
}

export function getPutDatapointsIdFavouriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['favourite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datapoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['favourite']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datapoints>['favourite']['put']>[0]
      options?: Parameters<ReturnType<typeof client.datapoints>['favourite']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatapointsIdFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints(params).favourite.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDatapointsIdFavourite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['favourite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.datapoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['favourite']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.datapoints>['favourite']['put']>[0]
            options?: Parameters<ReturnType<typeof client.datapoints>['favourite']['put']>[1]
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
    const mutationDefaults = getPutDatapointsIdFavouriteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatapointsIdHitsQueryKey(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['hits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/{id}/hits', params, keyArgs] as const
}

export function getDatapointsIdHitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['hits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsIdHitsQueryKey>
  >({
    queryKey: getDatapointsIdHitsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datapoints(params)
        .hits.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDatapointsIdHits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.datapoints>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatapointsIdHitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.datapoints>['hits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDatapointsIdHitsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDatapointsIdNotesMutationKey() {
  return ['datapoints', '/datapoints/{id}/notes', 'PUT'] as const
}

export function getPutDatapointsIdNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datapoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['notes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datapoints>['notes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.datapoints>['notes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatapointsIdNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints(params).notes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDatapointsIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.datapoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['notes']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.datapoints>['notes']['put']>[0]
            options?: Parameters<ReturnType<typeof client.datapoints>['notes']['put']>[1]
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
    const mutationDefaults = getPutDatapointsIdNotesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDomainsQueryKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function getDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsQueryKey>
  >({
    queryKey: getDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDomainsMutationKey() {
  return ['domains', '/domains', 'POST'] as const
}

export function getPostDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.domains.post>[0]
      options?: Parameters<typeof client.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.domains.post>[0]
            options?: Parameters<typeof client.domains.post>[1]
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
    const mutationDefaults = getPostDomainsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDomainsCountQueryKey(options?: Parameters<typeof client.domains.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/count', keyArgs] as const
}

export function getDomainsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.count.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsCountQueryKey>
  >({
    queryKey: getDomainsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDomainsCount<
  TData = Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDomainsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDomainsIdQueryKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{id}', params] as const
}

export function getDomainsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsIdQueryKey>
  >({
    queryKey: getDomainsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDomainsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostDomainsIdMutationKey() {
  return ['domains', '/domains/{id}', 'POST'] as const
}

export function getPostDomainsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDomainsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['post']>[1]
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
    const mutationDefaults = getPostDomainsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDomainsIdMutationKey() {
  return ['domains', '/domains/{id}', 'DELETE'] as const
}

export function getDeleteDomainsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDomainsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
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
    const mutationDefaults = getDeleteDomainsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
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
    const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsAggregatedQueryKey(
  options: Parameters<typeof client.groups.aggregated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/aggregated', keyArgs] as const
}

export function getGroupsAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.aggregated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.aggregated.get>>['error'], null>,
>(options: Parameters<typeof client.groups.aggregated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.aggregated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsAggregatedQueryKey>
  >({
    queryKey: getGroupsAggregatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.aggregated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsAggregated<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.aggregated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.aggregated.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.aggregated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsAggregatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.aggregated.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGroupsAggregatedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGroupsAggregatedListQueryKey(
  options: Parameters<typeof client.groups.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/aggregated/list', keyArgs] as const
}

export function getGroupsAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.aggregated.list.get>>['error'], null>,
>(options: Parameters<typeof client.groups.aggregated.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.aggregated.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsAggregatedListQueryKey>
  >({
    queryKey: getGroupsAggregatedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsAggregatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.aggregated.list.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.aggregated.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsAggregatedListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.aggregated.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGroupsAggregatedListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGroupsCountQueryKey(options?: Parameters<typeof client.groups.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/count', keyArgs] as const
}

export function getGroupsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.count.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsCountQueryKey>
  >({
    queryKey: getGroupsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsCount<
  TData = Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGroupsIdQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{id}', params] as const
}

export function getGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdQueryKey>
  >({
    queryKey: getGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'POST'] as const
}

export function getPostGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['post']>[1]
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
    const mutationDefaults = getPostGroupsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'DELETE'] as const
}

export function getDeleteGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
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
    const mutationDefaults = getDeleteGroupsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsIdAggregatedQueryKey(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/aggregated', params, keyArgs] as const
}

export function getGroupsIdAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdAggregatedQueryKey>
  >({
    queryKey: getGroupsIdAggregatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .aggregated.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsIdAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIdAggregatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['aggregated']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGroupsIdAggregatedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGroupsIdAggregatedListQueryKey(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/aggregated/list', params, keyArgs] as const
}

export function getGroupsIdAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdAggregatedListQueryKey>
  >({
    queryKey: getGroupsIdAggregatedListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .aggregated.list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsIdAggregatedList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIdAggregatedListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['aggregated']['list']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGroupsIdAggregatedListQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGroupsIdAggregatedSummaryQueryKey(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/aggregated/summary', params, keyArgs] as const
}

export function getGroupsIdAggregatedSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdAggregatedSummaryQueryKey>
  >({
    queryKey: getGroupsIdAggregatedSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .aggregated.summary.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsIdAggregatedSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIdAggregatedSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['aggregated']['summary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGroupsIdAggregatedSummaryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGroupsIdDatapointsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/datapoints', params, keyArgs] as const
}

export function getGroupsIdDatapointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdDatapointsQueryKey>
  >({
    queryKey: getGroupsIdDatapointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIdDatapointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['datapoints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsIdDatapointsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostGroupsIdDatapointsMutationKey() {
  return ['groups', '/groups/{id}/datapoints', 'POST'] as const
}

export function getPostGroupsIdDatapointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['datapoints']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['datapoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsIdDatapointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).datapoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsIdDatapoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['datapoints']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['datapoints']['post']>[1]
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
    const mutationDefaults = getPostGroupsIdDatapointsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsIdDatapointsCountQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/datapoints/count', params, keyArgs] as const
}

export function getGroupsIdDatapointsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdDatapointsCountQueryKey>
  >({
    queryKey: getGroupsIdDatapointsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIdDatapointsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['datapoints']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsIdDatapointsCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutGroupsIdFavouriteMutationKey() {
  return ['groups', '/groups/{id}/favourite', 'PUT'] as const
}

export function getPutGroupsIdFavouriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['favourite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['favourite']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['favourite']['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['favourite']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsIdFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).favourite.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGroupsIdFavourite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['favourite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['favourite']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups>['favourite']['put']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['favourite']['put']>[1]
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
    const mutationDefaults = getPutGroupsIdFavouriteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsIdHitsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['hits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/hits', params, keyArgs] as const
}

export function getGroupsIdHitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['hits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdHitsQueryKey>
  >({
    queryKey: getGroupsIdHitsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .hits.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsIdHits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIdHitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['hits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGroupsIdHitsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutGroupsIdNotesMutationKey() {
  return ['groups', '/groups/{id}/notes', 'PUT'] as const
}

export function getPutGroupsIdNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['notes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['notes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['notes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsIdNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).notes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGroupsIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['notes']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['notes']['put']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['notes']['put']>[1]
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
    const mutationDefaults = getPutGroupsIdNotesMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHitsQueryKey(options: Parameters<typeof client.hits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hits', '/hits', keyArgs] as const
}

export function getHitsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hits.get>>['error'], null>,
>(options: Parameters<typeof client.hits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHitsQueryKey>
  >({
    queryKey: getHitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hits.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHits<
  TData = Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hits.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hits.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHitsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMePlanQueryKey() {
  return ['me', '/me/plan'] as const
}

export function getMePlanQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.plan.get>>['error'], null>,
>(options?: Parameters<typeof client.me.plan.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMePlanQueryKey>
  >({
    queryKey: getMePlanQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMePlan<
  TData = Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.plan.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMePlanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.plan.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMePlanQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRetargetingQueryKey(options?: Parameters<typeof client.retargeting.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retargeting', '/retargeting', keyArgs] as const
}

export function getRetargetingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.get>>['error'], null>,
>(options?: Parameters<typeof client.retargeting.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRetargetingQueryKey>
  >({
    queryKey: getRetargetingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.retargeting.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRetargeting<
  TData = Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRetargetingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retargeting.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRetargetingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRetargetingMutationKey() {
  return ['retargeting', '/retargeting', 'POST'] as const
}

export function getPostRetargetingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.retargeting.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.retargeting.post>[0]
      options?: Parameters<typeof client.retargeting.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRetargetingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retargeting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRetargeting<
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.retargeting.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.retargeting.post>[0]
            options?: Parameters<typeof client.retargeting.post>[1]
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
    const mutationDefaults = getPostRetargetingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRetargetingCountQueryKey() {
  return ['retargeting', '/retargeting/count'] as const
}

export function getRetargetingCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.retargeting.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.count.get>>['error'], null>,
>(options?: Parameters<typeof client.retargeting.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.retargeting.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRetargetingCountQueryKey>
  >({
    queryKey: getRetargetingCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.retargeting.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRetargetingCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.retargeting.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.retargeting.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRetargetingCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retargeting.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRetargetingCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRetargetingIdQueryKey(params: Parameters<typeof client.retargeting>[0]) {
  return ['retargeting', '/retargeting/{id}', params] as const
}

export function getRetargetingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: Parameters<ReturnType<typeof client.retargeting>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetargetingIdQueryKey>
  >({
    queryKey: getRetargetingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retargeting(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRetargetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.retargeting>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRetargetingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retargeting>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRetargetingIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRetargetingIdMutationKey() {
  return ['retargeting', '/retargeting/{id}', 'POST'] as const
}

export function getPostRetargetingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.retargeting>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retargeting>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.retargeting>['post']>[0]
      options?: Parameters<ReturnType<typeof client.retargeting>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRetargetingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retargeting(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRetargetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.retargeting>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retargeting>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.retargeting>['post']>[0]
            options?: Parameters<ReturnType<typeof client.retargeting>['post']>[1]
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
    const mutationDefaults = getPostRetargetingIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRetargetingIdMutationKey() {
  return ['retargeting', '/retargeting/{id}', 'DELETE'] as const
}

export function getDeleteRetargetingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.retargeting>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retargeting>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.retargeting>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.retargeting>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRetargetingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retargeting(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRetargetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.retargeting>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retargeting>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.retargeting>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.retargeting>['delete']>[1]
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
    const mutationDefaults = getDeleteRetargetingIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRetargetingIdDatapointsQueryKey(
  params: Parameters<typeof client.retargeting>[0],
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retargeting', '/retargeting/{id}/datapoints', params, keyArgs] as const
}

export function getRetargetingIdDatapointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetargetingIdDatapointsQueryKey>
  >({
    queryKey: getRetargetingIdDatapointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retargeting(params)
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRetargetingIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.retargeting>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRetargetingIdDatapointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRetargetingIdDatapointsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRetargetingIdDatapointsCountQueryKey(
  params: Parameters<typeof client.retargeting>[0],
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retargeting', '/retargeting/{id}/datapoints/count', params, keyArgs] as const
}

export function getRetargetingIdDatapointsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetargetingIdDatapointsCountQueryKey>
  >({
    queryKey: getRetargetingIdDatapointsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retargeting(params)
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRetargetingIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.retargeting>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRetargetingIdDatapointsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRetargetingIdDatapointsCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsQueryKey>
  >({
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsMutationKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function getPostTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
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
    const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsCountQueryKey(options?: Parameters<typeof client.tags.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/count', keyArgs] as const
}

export function getTagsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.count.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsCountQueryKey>
  >({
    queryKey: getTagsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTagsCount<
  TData = Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTagsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTagsTagIdQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{tagId}', params] as const
}

export function getTagsTagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdQueryKey>
  >({
    queryKey: getTagsTagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsTagIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteTagsTagIdMutationKey() {
  return ['tags', '/tags/{tagId}', 'DELETE'] as const
}

export function getDeleteTagsTagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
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
    const mutationDefaults = getDeleteTagsTagIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsTagIdDatapointsQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/datapoints', params, keyArgs] as const
}

export function getTagsTagIdDatapointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdDatapointsQueryKey>
  >({
    queryKey: getTagsTagIdDatapointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsTagIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagIdDatapointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['datapoints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTagsTagIdDatapointsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteTagsTagIdDatapointsMutationKey() {
  return ['tags', '/tags/{tagId}/datapoints', 'DELETE'] as const
}

export function getDeleteTagsTagIdDatapointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['datapoints']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['datapoints']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagIdDatapointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).datapoints.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTagsTagIdDatapoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tags>['datapoints']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['datapoints']['delete']>[1]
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
    const mutationDefaults = getDeleteTagsTagIdDatapointsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsTagIdDatapointsCountQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/datapoints/count', params, keyArgs] as const
}

export function getTagsTagIdDatapointsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdDatapointsCountQueryKey>
  >({
    queryKey: getTagsTagIdDatapointsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsTagIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagIdDatapointsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['datapoints']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTagsTagIdDatapointsCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutTagsTagIdDatapointsPatchMutationKey() {
  return ['tags', '/tags/{tagId}/datapoints/patch', 'PUT'] as const
}

export function getPutTagsTagIdDatapointsPatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['patch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['patch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['datapoints']['patch']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['datapoints']['patch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsTagIdDatapointsPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).datapoints.patch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTagsTagIdDatapointsPatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['patch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['patch']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['datapoints']['patch']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['datapoints']['patch']['put']>[1]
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
    const mutationDefaults = getPutTagsTagIdDatapointsPatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsTagIdGroupsQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/groups', params, keyArgs] as const
}

export function getTagsTagIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdGroupsQueryKey>
  >({
    queryKey: getTagsTagIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsTagIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagIdGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsTagIdGroupsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteTagsTagIdGroupsMutationKey() {
  return ['tags', '/tags/{tagId}/groups', 'DELETE'] as const
}

export function getDeleteTagsTagIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['groups']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['groups']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).groups.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTagsTagIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tags>['groups']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['groups']['delete']>[1]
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
    const mutationDefaults = getDeleteTagsTagIdGroupsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsTagIdGroupsCountQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['groups']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/groups/count', params, keyArgs] as const
}

export function getTagsTagIdGroupsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['groups']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdGroupsCountQueryKey>
  >({
    queryKey: getTagsTagIdGroupsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .groups.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsTagIdGroupsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagIdGroupsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['groups']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTagsTagIdGroupsCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutTagsTagIdGroupsPatchMutationKey() {
  return ['tags', '/tags/{tagId}/groups/patch', 'PUT'] as const
}

export function getPutTagsTagIdGroupsPatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['patch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['patch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['groups']['patch']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['groups']['patch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsTagIdGroupsPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).groups.patch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTagsTagIdGroupsPatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['patch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['patch']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['groups']['patch']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['groups']['patch']['put']>[1]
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
    const mutationDefaults = getPutTagsTagIdGroupsPatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutTagsTagIdNameMutationKey() {
  return ['tags', '/tags/{tagId}/name', 'PUT'] as const
}

export function getPutTagsTagIdNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['name']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsTagIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTagsTagIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['name']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['name']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['name']['put']>[1]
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
    const mutationDefaults = getPutTagsTagIdNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
