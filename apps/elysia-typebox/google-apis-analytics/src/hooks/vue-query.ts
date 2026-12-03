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

export function getDataGaQueryOptions(options: Parameters<typeof client.data.ga.get>[0]) {
  return {
    queryKey: getDataGaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.ga.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataGa<
  TData = Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.ga.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
          ReturnType<typeof getDataGaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.ga.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataGaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.ga.get({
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

export function getDataMcfQueryKey(options: Parameters<typeof client.data.mcf.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/mcf', keyArgs] as const
}

export function getDataMcfQueryOptions(options: Parameters<typeof client.data.mcf.get>[0]) {
  return {
    queryKey: getDataMcfQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.mcf.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataMcf<
  TData = Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.mcf.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
          ReturnType<typeof getDataMcfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.mcf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataMcfQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.mcf.get({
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

export function getDataRealtimeQueryKey(options: Parameters<typeof client.data.realtime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/realtime', keyArgs] as const
}

export function getDataRealtimeQueryOptions(
  options: Parameters<typeof client.data.realtime.get>[0],
) {
  return {
    queryKey: getDataRealtimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.realtime.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataRealtime<
  TData = Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.realtime.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
          ReturnType<typeof getDataRealtimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.realtime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataRealtimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.realtime.get({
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

export function getManagementAccountSummariesQueryKey(
  options?: Parameters<typeof client.management.accountSummaries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/accountSummaries', keyArgs] as const
}

export function getManagementAccountSummariesQueryOptions(
  options?: Parameters<typeof client.management.accountSummaries.get>[0],
) {
  return {
    queryKey: getManagementAccountSummariesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management.accountSummaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountSummaries<
  TData = Extract<
    Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.management.accountSummaries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getManagementAccountSummariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.management.accountSummaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getManagementAccountSummariesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management.accountSummaries.get({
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

export function getManagementAccountsQueryKey(
  options?: Parameters<typeof client.management.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/accounts', keyArgs] as const
}

export function getManagementAccountsQueryOptions(
  options?: Parameters<typeof client.management.accounts.get>[0],
) {
  return {
    queryKey: getManagementAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.management.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.management.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.management.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.management.accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getManagementAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.management.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getManagementAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management.accounts.get({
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

export function getManagementAccountsAccountIdEntityUserLinksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/entityUserLinks',
    toValue(params),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdEntityUserLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdEntityUserLinksQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .entityUserLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdEntityUserLinks<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getManagementAccountsAccountIdEntityUserLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdEntityUserLinksQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .entityUserLinks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>) {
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
        .accounts(toValue(params))
        .entityUserLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManagementAccountsAccountIdEntityUserLinksMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']>[0]
  >,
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
        .accounts(toValue(params))
        .entityUserLinks(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdEntityUserLinksLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutManagementAccountsAccountIdEntityUserLinksLinkIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']>[0]
  >,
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
        .accounts(toValue(params))
        .entityUserLinks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteManagementAccountsAccountIdEntityUserLinksLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteManagementAccountsAccountIdEntityUserLinksLinkIdMutationOptions<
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

export function getManagementAccountsAccountIdFiltersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/filters',
    toValue(params),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdFiltersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['get']>[0],
) {
  return {
    queryKey: computed(() => getManagementAccountsAccountIdFiltersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getManagementAccountsAccountIdFiltersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdFiltersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .filters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>) {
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
      const { data, error } = await client.management
        .accounts(toValue(params))
        .filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdFilters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManagementAccountsAccountIdFiltersMutationOptions<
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

export function getManagementAccountsAccountIdFiltersFilterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['filters']>[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/filters/{filterId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getManagementAccountsAccountIdFiltersFilterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['filters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdFiltersFilterIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .filters(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdFiltersFilterId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['filters']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getManagementAccountsAccountIdFiltersFilterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdFiltersFilterIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .filters(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['filters']>[0]
  >,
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
        .accounts(toValue(params))
        .filters(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['filters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutManagementAccountsAccountIdFiltersFilterIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['filters']>[0]
  >,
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
        .accounts(toValue(params))
        .filters(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['filters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteManagementAccountsAccountIdFiltersFilterIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['filters']>[0]
  >,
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
        .accounts(toValue(params))
        .filters(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['filters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchManagementAccountsAccountIdFiltersFilterIdMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties',
    toValue(params),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['get']>[0],
) {
  return {
    queryKey: computed(() => getManagementAccountsAccountIdWebpropertiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebproperties<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getManagementAccountsAccountIdWebpropertiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>) {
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
        .accounts(toValue(params))
        .webproperties.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebproperties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManagementAccountsAccountIdWebpropertiesMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customDataSources']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customDataSources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSources<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .customDataSources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customDataSources(toValue(params3))
        .deleteUploadData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadData<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >['uploads']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customDataSources(toValue(params3))
        .uploads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .customDataSources(toValue(params3))
          .uploads.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customDataSources(toValue(params3))
        .uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']
      >['uploads']
    >[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/uploads/{uploadId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']
      >['uploads']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customDataSources(toValue(params3))
        .uploads(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']
      >['uploads']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .customDataSources(toValue(params3))
          .uploads(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customDimensions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customDimensions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDimensions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .customDimensions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customDimensions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
    >[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions/{customDimensionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customDimensions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .customDimensions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customDimensions(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customDimensions(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customMetrics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customMetrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .customMetrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customMetrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
    >[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics/{customMetricId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customMetrics(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .customMetrics(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customMetrics(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .customMetrics(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['entityAdWordsLinks']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .entityAdWordsLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .entityAdWordsLinks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .entityAdWordsLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .entityAdWordsLinks(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .entityAdWordsLinks(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .entityAdWordsLinks(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .entityAdWordsLinks(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .entityAdWordsLinks(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['entityUserLinks']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .entityUserLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityUserLinks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .entityUserLinks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .entityUserLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityUserLinks']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .entityUserLinks(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityUserLinks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityUserLinks']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .entityUserLinks(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityUserLinks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['entityUserLinks']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .entityUserLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['entityUserLinks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles(toValue(params3))
          .entityUserLinks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .entityUserLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['entityUserLinks']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .entityUserLinks(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['entityUserLinks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['entityUserLinks']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .entityUserLinks(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['entityUserLinks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .experiments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles(toValue(params3))
          .experiments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .experiments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .experiments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles(toValue(params3))
          .experiments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .experiments(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .experiments(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .experiments(toValue(params4))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .goals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles(toValue(params3))
          .goals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .goals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']
    >[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals/{goalId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .goals(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles(toValue(params3))
          .goals(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .goals(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .goals(toValue(params4))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .profileFilterLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles(toValue(params3))
          .profileFilterLinks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .profileFilterLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .profileFilterLinks(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles(toValue(params3))
          .profileFilterLinks(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .profileFilterLinks(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .profileFilterLinks(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .profileFilterLinks(toValue(params4))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .unsampledReports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles(toValue(params3))
          .unsampledReports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .unsampledReports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']
    >[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports/{unsampledReportId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .unsampledReports(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .profiles(toValue(params3))
          .unsampledReports(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .profiles(toValue(params3))
        .unsampledReports(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .remarketingAudiences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .remarketingAudiences.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .remarketingAudiences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesMutationOptions<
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

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >[0]
  >,
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .remarketingAudiences(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management
          .accounts(toValue(params))
          .webproperties(toValue(params2))
          .remarketingAudiences(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .remarketingAudiences(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .remarketingAudiences(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >[0]
  >,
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
        .accounts(toValue(params))
        .webproperties(toValue(params2))
        .remarketingAudiences(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.management.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostManagementClientIdHashClientId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.management)['clientId:hashClientId']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManagementClientIdHashClientIdMutationOptions<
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

export function getManagementSegmentsQueryKey(
  options?: Parameters<typeof client.management.segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/segments', keyArgs] as const
}

export function getManagementSegmentsQueryOptions(
  options?: Parameters<typeof client.management.segments.get>[0],
) {
  return {
    queryKey: getManagementSegmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.management.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useManagementSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.management.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.management.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.management.segments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.management.segments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getManagementSegmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.management.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getManagementSegmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.management.segments.get({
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

export function getMetadataReportTypeColumnsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata>[0]>,
) {
  return ['metadata', '/metadata/{reportType}/columns', toValue(params)] as const
}

export function getMetadataReportTypeColumnsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata>[0]>,
  options?: Parameters<ReturnType<typeof client.metadata>['columns']['get']>[0],
) {
  return {
    queryKey: computed(() => getMetadataReportTypeColumnsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .metadata(toValue(params))
        .columns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetadataReportTypeColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetadataReportTypeColumnsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata>['columns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMetadataReportTypeColumnsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .metadata(toValue(params))
          .columns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostProvisioningCreateAccountTicket<
  TError = Exclude<
    Awaited<ReturnType<typeof client.provisioning.createAccountTicket.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProvisioningCreateAccountTicketMutationOptions<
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

export function usePostProvisioningCreateAccountTree<
  TError = Exclude<
    Awaited<ReturnType<typeof client.provisioning.createAccountTree.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProvisioningCreateAccountTreeMutationOptions<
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

export function usePostUserDeletionUserDeletionRequestsUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserDeletionUserDeletionRequestsUpsertMutationOptions<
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
