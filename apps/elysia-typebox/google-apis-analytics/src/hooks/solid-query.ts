import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getDataKey() {
  return ['data'] as const
}

export function getManagementKey() {
  return ['management'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getProvisioningKey() {
  return ['provisioning'] as const
}

export function getUserDeletionKey() {
  return ['userDeletion'] as const
}

export function getDataGaQueryKey(options: Parameters<typeof client.data.ga.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/ga', keyArgs] as const
}

export function getDataGaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.ga.get>>['error'], null>,
>(options: Parameters<typeof client.data.ga.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataGaQueryKey>
  >({
    queryKey: getDataGaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.ga.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDataGa<
  TData = Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.ga.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDataGaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.ga.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDataGaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDataMcfQueryKey(options: Parameters<typeof client.data.mcf.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/mcf', keyArgs] as const
}

export function getDataMcfQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.mcf.get>>['error'], null>,
>(options: Parameters<typeof client.data.mcf.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataMcfQueryKey>
  >({
    queryKey: getDataMcfQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.mcf.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDataMcf<
  TData = Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.mcf.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDataMcfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.mcf.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDataMcfQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDataRealtimeQueryKey(options: Parameters<typeof client.data.realtime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/realtime', keyArgs] as const
}

export function getDataRealtimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.realtime.get>>['error'], null>,
>(options: Parameters<typeof client.data.realtime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataRealtimeQueryKey>
  >({
    queryKey: getDataRealtimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.realtime.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDataRealtime<
  TData = Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.realtime.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDataRealtimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.realtime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDataRealtimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getManagementAccountSummariesQueryKey(
  options?: Parameters<typeof client.management.accountSummaries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/accountSummaries', keyArgs] as const
}

export function getManagementAccountSummariesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.management.accountSummaries.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.management.accountSummaries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagementAccountSummariesQueryKey>
  >({
    queryKey: getManagementAccountSummariesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management.accountSummaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountSummaries<
  TData = Extract<
    Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.management.accountSummaries.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getManagementAccountSummariesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.management.accountSummaries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getManagementAccountSummariesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getManagementAccountsQueryKey(
  options?: Parameters<typeof client.management.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/accounts', keyArgs] as const
}

export function getManagementAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.management.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.management.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.management.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.management.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getManagementAccountsQueryKey>
  >({
    queryKey: getManagementAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.management.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.management.accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.management.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getManagementAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.management.accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getManagementAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getManagementAccountsAccountIdEntityUserLinksQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  options?: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/entityUserLinks',
    params,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdEntityUserLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagementAccountsAccountIdEntityUserLinksQueryKey>
  >({
    queryKey: getManagementAccountsAccountIdEntityUserLinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .entityUserLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdEntityUserLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getManagementAccountsAccountIdEntityUserLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdEntityUserLinksQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdEntityUserLinksMutationKey() {
  return ['management', '/management/accounts/{accountId}/entityUserLinks', 'POST'] as const
}

export function getPostManagementAccountsAccountIdEntityUserLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.management.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.management.accounts>['entityUserLinks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManagementAccountsAccountIdEntityUserLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .entityUserLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.management.accounts>['entityUserLinks']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.management.accounts>['entityUserLinks']['post']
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
    const mutationDefaults = getPostManagementAccountsAccountIdEntityUserLinksMutationOptions<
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

export function getPutManagementAccountsAccountIdEntityUserLinksLinkIdMutationKey() {
  return ['management', '/management/accounts/{accountId}/entityUserLinks/{linkId}', 'PUT'] as const
}

export function getPutManagementAccountsAccountIdEntityUserLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutManagementAccountsAccountIdEntityUserLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .entityUserLinks(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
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
    const mutationDefaults = getPutManagementAccountsAccountIdEntityUserLinksLinkIdMutationOptions<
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

export function getDeleteManagementAccountsAccountIdEntityUserLinksLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/entityUserLinks/{linkId}',
    'DELETE',
  ] as const
}

export function getDeleteManagementAccountsAccountIdEntityUserLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteManagementAccountsAccountIdEntityUserLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .entityUserLinks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteManagementAccountsAccountIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['entityUserLinks']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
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
    const mutationDefaults =
      getDeleteManagementAccountsAccountIdEntityUserLinksLinkIdMutationOptions<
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

export function getManagementAccountsAccountIdFiltersQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/accounts/{accountId}/filters', params, keyArgs] as const
}

export function getManagementAccountsAccountIdFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagementAccountsAccountIdFiltersQueryKey>
  >({
    queryKey: getManagementAccountsAccountIdFiltersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getManagementAccountsAccountIdFiltersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdFiltersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdFiltersMutationKey() {
  return ['management', '/management/accounts/{accountId}/filters', 'POST'] as const
}

export function getPostManagementAccountsAccountIdFiltersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.management.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.management.accounts>['filters']['post']>[0]
      options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManagementAccountsAccountIdFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management.accounts(params).filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdFilters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.management.accounts>['filters']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.management.accounts>['filters']['post']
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
    const mutationDefaults = getPostManagementAccountsAccountIdFiltersMutationOptions<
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

export function getManagementAccountsAccountIdFiltersFilterIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/filters/{filterId}',
    params,
    params2,
  ] as const
}

export function getManagementAccountsAccountIdFiltersFilterIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagementAccountsAccountIdFiltersFilterIdQueryKey>
  >({
    queryKey: getManagementAccountsAccountIdFiltersFilterIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .filters(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdFiltersFilterId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getManagementAccountsAccountIdFiltersFilterIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdFiltersFilterIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutManagementAccountsAccountIdFiltersFilterIdMutationKey() {
  return ['management', '/management/accounts/{accountId}/filters/{filterId}', 'PUT'] as const
}

export function getPutManagementAccountsAccountIdFiltersFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutManagementAccountsAccountIdFiltersFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .filters(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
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
    const mutationDefaults = getPutManagementAccountsAccountIdFiltersFilterIdMutationOptions<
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

export function getDeleteManagementAccountsAccountIdFiltersFilterIdMutationKey() {
  return ['management', '/management/accounts/{accountId}/filters/{filterId}', 'DELETE'] as const
}

export function getDeleteManagementAccountsAccountIdFiltersFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteManagementAccountsAccountIdFiltersFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .filters(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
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
    const mutationDefaults = getDeleteManagementAccountsAccountIdFiltersFilterIdMutationOptions<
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

export function getPatchManagementAccountsAccountIdFiltersFilterIdMutationKey() {
  return ['management', '/management/accounts/{accountId}/filters/{filterId}', 'PATCH'] as const
}

export function getPatchManagementAccountsAccountIdFiltersFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchManagementAccountsAccountIdFiltersFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .filters(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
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
    const mutationDefaults = getPatchManagementAccountsAccountIdFiltersFilterIdMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  options?: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/accounts/{accountId}/webproperties', params, keyArgs] as const
}

export function getManagementAccountsAccountIdWebpropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagementAccountsAccountIdWebpropertiesQueryKey>
  >({
    queryKey: getManagementAccountsAccountIdWebpropertiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebproperties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getManagementAccountsAccountIdWebpropertiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesMutationKey() {
  return ['management', '/management/accounts/{accountId}/webproperties', 'POST'] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.management.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.management.accounts>['webproperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManagementAccountsAccountIdWebpropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebproperties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.management.accounts>['webproperties']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.management.accounts>['webproperties']['post']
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
    const mutationDefaults = getPostManagementAccountsAccountIdWebpropertiesMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}',
    params,
    params2,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryKey>
  >({
    queryKey: getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdMutationOptions<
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

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}',
    'PATCH',
  ] as const
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchManagementAccountsAccountIdWebpropertiesWebPropertyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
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
    const mutationDefaults =
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customDataSources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customDataSources']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryKey
    >
  >({
    queryKey: getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customDataSources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSources<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/deleteUploadData',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['deleteUploadData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['deleteUploadData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['deleteUploadData']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['deleteUploadData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customDataSources(params3)
        .deleteUploadData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['deleteUploadData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['customDataSources']
                >['deleteUploadData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['deleteUploadData']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['deleteUploadData']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >['uploads']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/uploads',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >['uploads']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customDataSources(params3)
        .uploads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['customDataSources']
                >['uploads']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']
      >['uploads']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/uploads',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customDataSources(params3)
        .uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['customDataSources']
                >['uploads']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['uploads']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['uploads']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >['uploads']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/uploads/{uploadId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >['uploads']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']
      >['uploads']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDataSources']
            >['uploads']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customDataSources(params3)
        .uploads(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >['uploads']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['customDataSources']
                  >['uploads']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customDimensions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customDimensions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryKey
    >
  >({
    queryKey: getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customDimensions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDimensions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDimensions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customDimensions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDimensions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions/{customDimensionId}',
    params,
    params2,
    params3,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customDimensions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['customDimensions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions/{customDimensionId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customDimensions(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['customDimensions']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDimensions']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDimensions']
              >['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdMutationOptions<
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

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions/{customDimensionId}',
    'PATCH',
  ] as const
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customDimensions(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['customDimensions']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDimensions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDimensions']
              >['patch']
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
    const mutationDefaults =
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customMetrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customMetrics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryKey>
  >({
    queryKey: getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customMetrics']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customMetrics']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customMetrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customMetrics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics/{customMetricId}',
    params,
    params2,
    params3,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customMetrics(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['customMetrics']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics/{customMetricId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customMetrics(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['customMetrics']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customMetrics']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customMetrics']
              >['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdMutationOptions<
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

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics/{customMetricId}',
    'PATCH',
  ] as const
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .customMetrics(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['customMetrics']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customMetrics']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customMetrics']
              >['patch']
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
    const mutationDefaults =
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['entityAdWordsLinks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['entityAdWordsLinks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryKey
    >
  >({
    queryKey: getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .entityAdWordsLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .entityAdWordsLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
    params,
    params2,
    params3,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .entityAdWordsLinks(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['entityAdWordsLinks']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .entityAdWordsLinks(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['entityAdWordsLinks']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationOptions<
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

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
    'DELETE',
  ] as const
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .entityAdWordsLinks(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['entityAdWordsLinks']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['delete']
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
    const mutationDefaults =
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationOptions<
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

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
    'PATCH',
  ] as const
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .entityAdWordsLinks(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['entityAdWordsLinks']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['patch']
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
    const mutationDefaults =
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['entityUserLinks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['entityUserLinks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryKey
    >
  >({
    queryKey: getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .entityUserLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityUserLinks']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityUserLinks']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .entityUserLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityUserLinks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityUserLinks']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityUserLinks']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksMutationOptions<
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

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks/{linkId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityUserLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .entityUserLinks(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityUserLinks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['entityUserLinks']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityUserLinks']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityUserLinks']
              >['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdMutationOptions<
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

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks/{linkId}',
    'DELETE',
  ] as const
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityUserLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .entityUserLinks(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityUserLinks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['entityUserLinks']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityUserLinks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityUserLinks']
              >['delete']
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
    const mutationDefaults =
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['profiles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryKey>
  >({
    queryKey: getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['profiles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['profiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['profiles']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
    params,
    params2,
    params3,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryKey
    >
  >({
    queryKey: getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationOptions<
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

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
    'DELETE',
  ] as const
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['delete']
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
    const mutationDefaults =
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationOptions<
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

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
    'PATCH',
  ] as const
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['patch']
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
    const mutationDefaults =
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['entityUserLinks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['entityUserLinks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .entityUserLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['entityUserLinks']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['entityUserLinks']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .entityUserLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['entityUserLinks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['entityUserLinks']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['entityUserLinks']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksMutationOptions<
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

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks/{linkId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['entityUserLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .entityUserLinks(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['entityUserLinks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['entityUserLinks']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['entityUserLinks']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['entityUserLinks']
              >['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks/{linkId}',
    'DELETE',
  ] as const
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['entityUserLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .entityUserLinks(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['entityUserLinks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['entityUserLinks']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['entityUserLinks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['entityUserLinks']
              >['delete']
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
    const mutationDefaults =
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .experiments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .experiments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .experiments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['experiments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .experiments(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['experiments']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
    'DELETE',
  ] as const
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .experiments(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['experiments']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['delete']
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
    const mutationDefaults =
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
    'PATCH',
  ] as const
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .experiments(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['experiments']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['patch']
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
    const mutationDefaults =
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .goals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['goals']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .goals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['goals']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals/{goalId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .goals(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['goals']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals/{goalId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .goals(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['goals']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['goals']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['goals']
              >['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals/{goalId}',
    'PATCH',
  ] as const
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .goals(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['goals']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['goals']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['goals']
              >['patch']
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
    const mutationDefaults =
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .profileFilterLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .profileFilterLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .profileFilterLinks(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['profileFilterLinks']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .profileFilterLinks(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['profileFilterLinks']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
    'DELETE',
  ] as const
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .profileFilterLinks(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['profileFilterLinks']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['delete']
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
    const mutationDefaults =
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
    'PATCH',
  ] as const
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .profileFilterLinks(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['profileFilterLinks']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['patch']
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
    const mutationDefaults =
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .unsampledReports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['unsampledReports']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .unsampledReports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['unsampledReports']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['unsampledReports']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['unsampledReports']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports/{unsampledReportId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .unsampledReports(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['unsampledReports']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports/{unsampledReportId}',
    'DELETE',
  ] as const
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .profiles(params3)
        .unsampledReports(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.management.accounts>['webproperties']
                    >['profiles']
                  >['unsampledReports']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['unsampledReports']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['unsampledReports']
              >['delete']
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
    const mutationDefaults =
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryKey
    >
  >({
    queryKey: getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .remarketingAudiences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences',
    'POST',
  ] as const
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .remarketingAudiences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']['post']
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
    const mutationDefaults =
      getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
    params,
    params2,
    params3,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryKey
    >
  >({
    queryKey:
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .remarketingAudiences(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['remarketingAudiences']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
    'PUT',
  ] as const
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .remarketingAudiences(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['remarketingAudiences']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['put']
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
    const mutationDefaults =
      getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationOptions<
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

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
    'DELETE',
  ] as const
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .remarketingAudiences(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['remarketingAudiences']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['delete']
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
    const mutationDefaults =
      getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationOptions<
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

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
    'PATCH',
  ] as const
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management
        .accounts(params)
        .webproperties(params2)
        .remarketingAudiences(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.management.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['remarketingAudiences']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['patch']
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
    const mutationDefaults =
      getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationOptions<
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

export function getPostManagementClientIdHashClientIdMutationKey() {
  return ['management', '/management/clientId:hashClientId', 'POST'] as const
}

export function getPostManagementClientIdHashClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.management)['clientId:hashClientId']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.management)['clientId:hashClientId']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.management)['clientId:hashClientId']['post']>[0]
      options?: Parameters<(typeof client.management)['clientId:hashClientId']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManagementClientIdHashClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.management['clientId:hashClientId'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagementClientIdHashClientId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.management)['clientId:hashClientId']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.management)['clientId:hashClientId']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.management)['clientId:hashClientId']['post']>[0]
            options?: Parameters<(typeof client.management)['clientId:hashClientId']['post']>[1]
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
    const mutationDefaults = getPostManagementClientIdHashClientIdMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getManagementSegmentsQueryKey(
  options?: Parameters<typeof client.management.segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/segments', keyArgs] as const
}

export function getManagementSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.management.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.management.segments.get>>['error'], null>,
>(options?: Parameters<typeof client.management.segments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.management.segments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getManagementSegmentsQueryKey>
  >({
    queryKey: getManagementSegmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.management.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createManagementSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.management.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.management.segments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.management.segments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getManagementSegmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.management.segments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getManagementSegmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetadataReportTypeColumnsQueryKey(
  params: Parameters<typeof client.metadata>[0],
) {
  return ['metadata', '/metadata/{reportType}/columns', params] as const
}

export function getMetadataReportTypeColumnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata>[0],
  options?: Parameters<ReturnType<typeof client.metadata>['columns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataReportTypeColumnsQueryKey>
  >({
    queryKey: getMetadataReportTypeColumnsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .metadata(params)
        .columns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataReportTypeColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metadata>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataReportTypeColumnsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata>['columns']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataReportTypeColumnsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostProvisioningCreateAccountTicketMutationKey() {
  return ['provisioning', '/provisioning/createAccountTicket', 'POST'] as const
}

export function getPostProvisioningCreateAccountTicketMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.provisioning.createAccountTicket.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.provisioning.createAccountTicket.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.provisioning.createAccountTicket.post>[0]
      options?: Parameters<typeof client.provisioning.createAccountTicket.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProvisioningCreateAccountTicketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.provisioning.createAccountTicket.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProvisioningCreateAccountTicket<
  TError = Exclude<
    Awaited<ReturnType<typeof client.provisioning.createAccountTicket.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.provisioning.createAccountTicket.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.provisioning.createAccountTicket.post>[0]
            options?: Parameters<typeof client.provisioning.createAccountTicket.post>[1]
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
    const mutationDefaults = getPostProvisioningCreateAccountTicketMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostProvisioningCreateAccountTreeMutationKey() {
  return ['provisioning', '/provisioning/createAccountTree', 'POST'] as const
}

export function getPostProvisioningCreateAccountTreeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.provisioning.createAccountTree.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.provisioning.createAccountTree.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.provisioning.createAccountTree.post>[0]
      options?: Parameters<typeof client.provisioning.createAccountTree.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProvisioningCreateAccountTreeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.provisioning.createAccountTree.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProvisioningCreateAccountTree<
  TError = Exclude<
    Awaited<ReturnType<typeof client.provisioning.createAccountTree.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.provisioning.createAccountTree.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.provisioning.createAccountTree.post>[0]
            options?: Parameters<typeof client.provisioning.createAccountTree.post>[1]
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
    const mutationDefaults = getPostProvisioningCreateAccountTreeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserDeletionUserDeletionRequestsUpsertMutationKey() {
  return ['userDeletion', '/userDeletion/userDeletionRequests:upsert', 'POST'] as const
}

export function getPostUserDeletionUserDeletionRequestsUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>[0]
      options?: Parameters<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserDeletionUserDeletionRequestsUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userDeletion['userDeletionRequests:upsert'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostUserDeletionUserDeletionRequestsUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>[0]
            options?: Parameters<
              (typeof client.userDeletion)['userDeletionRequests:upsert']['post']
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
    const mutationDefaults = getPostUserDeletionUserDeletionRequestsUpsertMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
