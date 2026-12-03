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

export function getAccountKey() {
  return ['account'] as const
}

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getArchivesKey() {
  return ['archives'] as const
}

export function getEventTypesKey() {
  return ['event_types'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getImagesKey() {
  return ['images'] as const
}

export function getImportKey() {
  return ['import'] as const
}

export function getImportsKey() {
  return ['imports'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getPoliciesKey() {
  return ['policies'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getRegistriesKey() {
  return ['registries'] as const
}

export function getRepositoriesKey() {
  return ['repositories'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getSummariesKey() {
  return ['summaries'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions(options?: Parameters<typeof client.account.get>[0]) {
  return {
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.get({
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

export function getAccountsQueryKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions(options?: Parameters<typeof client.accounts.get>[0]) {
  return {
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounts.get({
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

export function getPostAccountsMutationKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function getPostAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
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
  const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsAccountnameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountname}', toValue(params)] as const
}

export function getAccountsAccountnameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountnameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountnameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountnameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAccountsAccountnameMutationKey() {
  return ['accounts', '/accounts/{accountname}', 'DELETE'] as const
}

export function getDeleteAccountsAccountnameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountnameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountname<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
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
  const mutationDefaults = getDeleteAccountsAccountnameMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getPutAccountsAccountnameStateMutationKey() {
  return ['accounts', '/accounts/{accountname}/state', 'PUT'] as const
}

export function getPutAccountsAccountnameStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['state']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['state']['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['state']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountnameStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountnameState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['state']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['state']['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['state']['put']>[1]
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
  const mutationDefaults = getPutAccountsAccountnameStateMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getAccountsAccountnameUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountname}/users', toValue(params)] as const
}

export function getAccountsAccountnameUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountnameUsersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountnameUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountnameUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountnameUsersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAccountsAccountnameUsersMutationKey() {
  return ['accounts', '/accounts/{accountname}/users', 'POST'] as const
}

export function getPostAccountsAccountnameUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountnameUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountnameUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['users']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['users']['post']>[1]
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
  const mutationDefaults = getPostAccountsAccountnameUsersMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getAccountsAccountnameUsersUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
) {
  return [
    'accounts',
    '/accounts/{accountname}/users/{username}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountsAccountnameUsersUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountnameUsersUsernameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .users(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountnameUsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountnameUsersUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountnameUsersUsernameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAccountsAccountnameUsersUsernameMutationKey() {
  return ['accounts', '/accounts/{accountname}/users/{username}', 'DELETE'] as const
}

export function getDeleteAccountsAccountnameUsersUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountnameUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountnameUsersUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['users']>['delete']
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
  const mutationDefaults = getDeleteAccountsAccountnameUsersUsernameMutationOptions<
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

export function getAccountsAccountnameUsersUsernameCredentialsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
) {
  return [
    'accounts',
    '/accounts/{accountname}/users/{username}/credentials',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountsAccountnameUsersUsernameCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountsAccountnameUsersUsernameCredentialsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .users(toValue(params2))
        .credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountnameUsersUsernameCredentials<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountnameUsersUsernameCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountsAccountnameUsersUsernameCredentialsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .users(toValue(params2))
          .credentials.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAccountsAccountnameUsersUsernameCredentialsMutationKey() {
  return ['accounts', '/accounts/{accountname}/users/{username}/credentials', 'POST'] as const
}

export function getPostAccountsAccountnameUsersUsernameCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountnameUsersUsernameCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .users(toValue(params2))
        .credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountnameUsersUsernameCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['post']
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
  const mutationDefaults = getPostAccountsAccountnameUsersUsernameCredentialsMutationOptions<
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

export function getDeleteAccountsAccountnameUsersUsernameCredentialsMutationKey() {
  return ['accounts', '/accounts/{accountname}/users/{username}/credentials', 'DELETE'] as const
}

export function getDeleteAccountsAccountnameUsersUsernameCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountnameUsersUsernameCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .users(toValue(params2))
        .credentials.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountnameUsersUsernameCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['delete']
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
  const mutationDefaults = getDeleteAccountsAccountnameUsersUsernameCredentialsMutationOptions<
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

export function getArchivesQueryKey() {
  return ['archives', '/archives'] as const
}

export function getArchivesQueryOptions(options?: Parameters<typeof client.archives.get>[0]) {
  return {
    queryKey: getArchivesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArchives<
  TData = Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
          ReturnType<typeof getArchivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArchivesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archives.get({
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

export function getArchivesImagesQueryKey() {
  return ['archives', '/archives/images'] as const
}

export function getArchivesImagesQueryOptions(
  options?: Parameters<typeof client.archives.images.get>[0],
) {
  return {
    queryKey: getArchivesImagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archives.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArchivesImages<
  TData = Extract<Awaited<ReturnType<typeof client.archives.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.images.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.archives.images.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.archives.images.get>>, { error: null }>['data'],
          ReturnType<typeof getArchivesImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archives.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArchivesImagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archives.images.get({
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

export function getPostArchivesImagesMutationKey() {
  return ['archives', '/archives/images', 'POST'] as const
}

export function getPostArchivesImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.archives.images.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.archives.images.post>[0]
      options?: Parameters<typeof client.archives.images.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArchivesImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.archives.images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArchivesImages<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.archives.images.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.archives.images.post>[0]
            options?: Parameters<typeof client.archives.images.post>[1]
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
  const mutationDefaults = getPostArchivesImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getArchivesImagesImageDigestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.archives.images>[0]>,
) {
  return ['archives', '/archives/images/{imageDigest}', toValue(params)] as const
}

export function getArchivesImagesImageDigestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.archives.images>[0]>,
  options?: Parameters<ReturnType<typeof client.archives.images>['get']>[0],
) {
  return {
    queryKey: computed(() => getArchivesImagesImageDigestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archives
        .images(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useArchivesImagesImageDigest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.archives.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.images>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.archives.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.archives.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.archives.images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArchivesImagesImageDigestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.archives.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getArchivesImagesImageDigestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archives
          .images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteArchivesImagesImageDigestMutationKey() {
  return ['archives', '/archives/images/{imageDigest}', 'DELETE'] as const
}

export function getDeleteArchivesImagesImageDigestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.images>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.archives.images>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.archives.images>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.archives.images>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.archives.images>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteArchivesImagesImageDigestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.archives.images(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteArchivesImagesImageDigest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.images>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.archives.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.archives.images>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.archives.images>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.archives.images>['delete']>[1]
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
  const mutationDefaults = getDeleteArchivesImagesImageDigestMutationOptions<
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

export function getArchivesRulesQueryKey(
  options?: Parameters<typeof client.archives.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archives', '/archives/rules', keyArgs] as const
}

export function getArchivesRulesQueryOptions(
  options?: Parameters<typeof client.archives.rules.get>[0],
) {
  return {
    queryKey: getArchivesRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archives.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArchivesRules<
  TData = Extract<Awaited<ReturnType<typeof client.archives.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.archives.rules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.archives.rules.get>>, { error: null }>['data'],
          ReturnType<typeof getArchivesRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archives.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArchivesRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archives.rules.get({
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

export function getPostArchivesRulesMutationKey() {
  return ['archives', '/archives/rules', 'POST'] as const
}

export function getPostArchivesRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.archives.rules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.archives.rules.post>[0]
      options?: Parameters<typeof client.archives.rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArchivesRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.archives.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArchivesRules<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.archives.rules.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.archives.rules.post>[0]
            options?: Parameters<typeof client.archives.rules.post>[1]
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
  const mutationDefaults = getPostArchivesRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getArchivesRulesRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.archives.rules>[0]>,
) {
  return ['archives', '/archives/rules/{ruleId}', toValue(params)] as const
}

export function getArchivesRulesRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.archives.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.archives.rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getArchivesRulesRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archives
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useArchivesRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.archives.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.rules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.archives.rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.archives.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.archives.rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArchivesRulesRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.archives.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getArchivesRulesRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archives
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteArchivesRulesRuleIdMutationKey() {
  return ['archives', '/archives/rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteArchivesRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.archives.rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.archives.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.archives.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.archives.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteArchivesRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.archives.rules(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteArchivesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.archives.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.archives.rules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.archives.rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.archives.rules>['delete']>[1]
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
  const mutationDefaults = getDeleteArchivesRulesRuleIdMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getEventTypesQueryKey() {
  return ['event_types', '/event_types'] as const
}

export function getEventTypesQueryOptions(options?: Parameters<typeof client.event_types.get>[0]) {
  return {
    queryKey: getEventTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.event_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventTypes<
  TData = Extract<Awaited<ReturnType<typeof client.event_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.event_types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.event_types.get>>, { error: null }>['data'],
          ReturnType<typeof getEventTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.event_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.event_types.get({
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

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions(options?: Parameters<typeof client.events.get>[0]) {
  return {
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.get({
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

export function getDeleteEventsMutationKey() {
  return ['events', '/events', 'DELETE'] as const
}

export function getDeleteEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.events.delete>[0]
      options?: Parameters<typeof client.events.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.events.delete>[0]
            options?: Parameters<typeof client.events.delete>[1]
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
  const mutationDefaults = getDeleteEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{eventId}', toValue(params)] as const
}

export function getEventsEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsEventIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsEventIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteEventsEventIdMutationKey() {
  return ['events', '/events/{eventId}', 'DELETE'] as const
}

export function getDeleteEventsEventIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.events>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEventsEventId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.events>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.events>['delete']>[1]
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
  const mutationDefaults = getDeleteEventsEventIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getImagesQueryKey(options?: Parameters<typeof client.images.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['images', '/images', keyArgs] as const
}

export function getImagesQueryOptions(options?: Parameters<typeof client.images.get>[0]) {
  return {
    queryKey: getImagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImages<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
          ReturnType<typeof getImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.images.get({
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

export function getPostImagesMutationKey() {
  return ['images', '/images', 'POST'] as const
}

export function getPostImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.images.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.images.post>[0]
      options?: Parameters<typeof client.images.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImages<
  TError = Exclude<Awaited<ReturnType<typeof client.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.images.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.images.post>[0]
            options?: Parameters<typeof client.images.post>[1]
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
  const mutationDefaults = getPostImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteImagesMutationKey() {
  return ['images', '/images', 'DELETE'] as const
}

export function getDeleteImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.images.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.images.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.images.delete>[0]
      options: Parameters<typeof client.images.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImages<
  TError = Exclude<Awaited<ReturnType<typeof client.images.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.images.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.images.delete>[0]
            options: Parameters<typeof client.images.delete>[1]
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
  const mutationDefaults = getDeleteImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImagesByIdImageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
) {
  return ['images', '/images/by_id/{imageId}', toValue(params)] as const
}

export function getImagesByIdImageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: Parameters<ReturnType<typeof client.images.by_id>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesByIdImageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.images
        .by_id(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesByIdImageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesByIdImageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images.by_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesByIdImageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.images
          .by_id(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteImagesByIdImageIdMutationKey() {
  return ['images', '/images/by_id/{imageId}', 'DELETE'] as const
}

export function getDeleteImagesByIdImageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images.by_id>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.images.by_id>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.images.by_id>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImagesByIdImageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images.by_id(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImagesByIdImageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.images.by_id>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.images.by_id>['delete']>[1]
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
  const mutationDefaults = getDeleteImagesByIdImageIdMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getImagesByIdImageIdCheckQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options: Parameters<ReturnType<typeof client.images.by_id>['check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['images', '/images/by_id/{imageId}/check', toValue(params), keyArgs] as const
}

export function getImagesByIdImageIdCheckQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options: Parameters<ReturnType<typeof client.images.by_id>['check']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesByIdImageIdCheckQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.images
        .by_id(toValue(params))
        .check.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesByIdImageIdCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['check']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['check']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesByIdImageIdCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.images.by_id>['check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesByIdImageIdCheckQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.images
          .by_id(toValue(params))
          .check.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesByIdImageIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
) {
  return ['images', '/images/by_id/{imageId}/content', toValue(params)] as const
}

export function getImagesByIdImageIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: Parameters<ReturnType<typeof client.images.by_id>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesByIdImageIdContentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.images
        .by_id(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesByIdImageIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesByIdImageIdContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images.by_id>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesByIdImageIdContentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.images
          .by_id(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesByIdImageIdContentFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
) {
  return ['images', '/images/by_id/{imageId}/content/files', toValue(params)] as const
}

export function getImagesByIdImageIdContentFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: Parameters<ReturnType<typeof client.images.by_id>['content']['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesByIdImageIdContentFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.images
        .by_id(toValue(params))
        .content.files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesByIdImageIdContentFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesByIdImageIdContentFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images.by_id>['content']['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesByIdImageIdContentFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.images
          .by_id(toValue(params))
          .content.files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesByIdImageIdContentJavaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
) {
  return ['images', '/images/by_id/{imageId}/content/java', toValue(params)] as const
}

export function getImagesByIdImageIdContentJavaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: Parameters<ReturnType<typeof client.images.by_id>['content']['java']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesByIdImageIdContentJavaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.images
        .by_id(toValue(params))
        .content.java.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesByIdImageIdContentJava<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['java']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['java']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['java']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['java']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesByIdImageIdContentJavaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images.by_id>['content']['java']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesByIdImageIdContentJavaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.images
          .by_id(toValue(params))
          .content.java.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesByIdImageIdContentCtypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images.by_id>['content']>[0]>,
) {
  return [
    'images',
    '/images/by_id/{imageId}/content/{ctype}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getImagesByIdImageIdContentCtypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images.by_id>['content']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.images.by_id>['content']>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesByIdImageIdContentCtypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.images
        .by_id(toValue(params))
        .content(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesByIdImageIdContentCtype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['content']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['content']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images.by_id>['content']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['content']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['content']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesByIdImageIdContentCtypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.images.by_id>['content']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesByIdImageIdContentCtypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.images
          .by_id(toValue(params))
          .content(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesByIdImageIdVulnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
) {
  return ['images', '/images/by_id/{imageId}/vuln', toValue(params)] as const
}

export function getImagesByIdImageIdVulnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: Parameters<ReturnType<typeof client.images.by_id>['vuln']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesByIdImageIdVulnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.images
        .by_id(toValue(params))
        .vuln.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesByIdImageIdVuln<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['vuln']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['vuln']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['vuln']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['vuln']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesByIdImageIdVulnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images.by_id>['vuln']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesByIdImageIdVulnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.images
          .by_id(toValue(params))
          .vuln.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesByIdImageIdVulnVtypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images.by_id>['vuln']>[0]>,
) {
  return [
    'images',
    '/images/by_id/{imageId}/vuln/{vtype}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getImagesByIdImageIdVulnVtypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images.by_id>['vuln']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesByIdImageIdVulnVtypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.images
        .by_id(toValue(params))
        .vuln(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesByIdImageIdVulnVtype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images.by_id>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images.by_id>['vuln']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesByIdImageIdVulnVtypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesByIdImageIdVulnVtypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.images
          .by_id(toValue(params))
          .vuln(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}', toValue(params)] as const
}

export function getImagesImageDigestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteImagesImageDigestMutationKey() {
  return ['images', '/images/{imageDigest}', 'DELETE'] as const
}

export function getDeleteImagesImageDigestMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.images>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.images>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImagesImageDigestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImagesImageDigest<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.images>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.images>['delete']>[1]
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
  const mutationDefaults = getDeleteImagesImageDigestMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getImagesImageDigestArtifactsFileContentSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}/artifacts/file_content_search', toValue(params)] as const
}

export function getImagesImageDigestArtifactsFileContentSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<
    ReturnType<typeof client.images>['artifacts']['file_content_search']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestArtifactsFileContentSearchQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .artifacts.file_content_search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestArtifactsFileContentSearch<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.images>['artifacts']['file_content_search']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.images>['artifacts']['file_content_search']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.images>['artifacts']['file_content_search']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.images>['artifacts']['file_content_search']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestArtifactsFileContentSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.images>['artifacts']['file_content_search']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestArtifactsFileContentSearchQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .artifacts.file_content_search.get({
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

export function getImagesImageDigestArtifactsRetrievedFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}/artifacts/retrieved_files', toValue(params)] as const
}

export function getImagesImageDigestArtifactsRetrievedFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['artifacts']['retrieved_files']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestArtifactsRetrievedFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .artifacts.retrieved_files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestArtifactsRetrievedFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['artifacts']['retrieved_files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.images>['artifacts']['retrieved_files']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.images>['artifacts']['retrieved_files']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.images>['artifacts']['retrieved_files']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestArtifactsRetrievedFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['artifacts']['retrieved_files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestArtifactsRetrievedFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .artifacts.retrieved_files.get({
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

export function getImagesImageDigestArtifactsSecretSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}/artifacts/secret_search', toValue(params)] as const
}

export function getImagesImageDigestArtifactsSecretSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['artifacts']['secret_search']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestArtifactsSecretSearchQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .artifacts.secret_search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestArtifactsSecretSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['artifacts']['secret_search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.images>['artifacts']['secret_search']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.images>['artifacts']['secret_search']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.images>['artifacts']['secret_search']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestArtifactsSecretSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['artifacts']['secret_search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestArtifactsSecretSearchQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .artifacts.secret_search.get({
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

export function getImagesImageDigestCheckQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options: Parameters<ReturnType<typeof client.images>['check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['images', '/images/{imageDigest}/check', toValue(params), keyArgs] as const
}

export function getImagesImageDigestCheckQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options: Parameters<ReturnType<typeof client.images>['check']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestCheckQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .check.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['check']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['check']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.images>['check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestCheckQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .check.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}/content', toValue(params)] as const
}

export function getImagesImageDigestContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestContentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestContentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestContentFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}/content/files', toValue(params)] as const
}

export function getImagesImageDigestContentFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['content']['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestContentFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .content.files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestContentFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestContentFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['content']['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestContentFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .content.files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestContentJavaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}/content/java', toValue(params)] as const
}

export function getImagesImageDigestContentJavaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['content']['java']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestContentJavaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .content.java.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestContentJava<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['java']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['java']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['java']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['java']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestContentJavaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['content']['java']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestContentJavaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .content.java.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestContentMalwareQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}/content/malware', toValue(params)] as const
}

export function getImagesImageDigestContentMalwareQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['content']['malware']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestContentMalwareQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .content.malware.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestContentMalware<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['malware']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['malware']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['malware']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['malware']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestContentMalwareQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['content']['malware']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestContentMalwareQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .content.malware.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestContentCtypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images>['content']>[0]>,
) {
  return [
    'images',
    '/images/{imageDigest}/content/{ctype}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getImagesImageDigestContentCtypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images>['content']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.images>['content']>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestContentCtypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .content(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestContentCtype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['content']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['content']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images>['content']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['content']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['content']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestContentCtypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.images>['content']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestContentCtypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .content(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}/metadata', toValue(params)] as const
}

export function getImagesImageDigestMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestMetadataMtypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images>['metadata']>[0]>,
) {
  return [
    'images',
    '/images/{imageDigest}/metadata/{mtype}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getImagesImageDigestMetadataMtypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images>['metadata']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestMetadataMtypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .metadata(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestMetadataMtype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images>['metadata']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestMetadataMtypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestMetadataMtypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .metadata(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestSbomsNativeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}/sboms/native', toValue(params)] as const
}

export function getImagesImageDigestSbomsNativeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['sboms']['native']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestSbomsNativeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .sboms.native.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestSbomsNative<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['sboms']['native']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['sboms']['native']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['sboms']['native']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['sboms']['native']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestSbomsNativeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['sboms']['native']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestSbomsNativeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .sboms.native.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestVulnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{imageDigest}/vuln', toValue(params)] as const
}

export function getImagesImageDigestVulnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['vuln']['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestVulnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .vuln.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestVuln<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['vuln']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['vuln']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['vuln']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['vuln']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestVulnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['vuln']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesImageDigestVulnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .vuln.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesImageDigestVulnVtypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images>['vuln']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'images',
    '/images/{imageDigest}/vuln/{vtype}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getImagesImageDigestVulnVtypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images>['vuln']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesImageDigestVulnVtypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .vuln(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesImageDigestVulnVtype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.images>['vuln']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesImageDigestVulnVtypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getImagesImageDigestVulnVtypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .vuln(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostImportImagesMutationKey() {
  return ['import', '/import/images', 'POST'] as const
}

export function getPostImportImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.import.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.import.images.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.import.images.post>[0]
      options?: Parameters<typeof client.import.images.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.import.images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportImages<
  TError = Exclude<Awaited<ReturnType<typeof client.import.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.import.images.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.import.images.post>[0]
            options?: Parameters<typeof client.import.images.post>[1]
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
  const mutationDefaults = getPostImportImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImportsImagesQueryKey() {
  return ['imports', '/imports/images'] as const
}

export function getImportsImagesQueryOptions(
  options?: Parameters<typeof client.imports.images.get>[0],
) {
  return {
    queryKey: getImportsImagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.imports.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImportsImages<
  TData = Extract<Awaited<ReturnType<typeof client.imports.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.imports.images.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.imports.images.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.imports.images.get>>, { error: null }>['data'],
          ReturnType<typeof getImportsImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.imports.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImportsImagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.imports.images.get({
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

export function getPostImportsImagesMutationKey() {
  return ['imports', '/imports/images', 'POST'] as const
}

export function getPostImportsImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.imports.images.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.imports.images.post>[0]
      options?: Parameters<typeof client.imports.images.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportsImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports.images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportsImages<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.imports.images.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.imports.images.post>[0]
            options?: Parameters<typeof client.imports.images.post>[1]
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
  const mutationDefaults = getPostImportsImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImportsImagesOperationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
) {
  return ['imports', '/imports/images/{operation_id}', toValue(params)] as const
}

export function getImportsImagesOperationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: Parameters<ReturnType<typeof client.imports.images>['get']>[0],
) {
  return {
    queryKey: computed(() => getImportsImagesOperationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImportsImagesOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportsImagesOperationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImportsImagesOperationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.imports
          .images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteImportsImagesOperationIdMutationKey() {
  return ['imports', '/imports/images/{operation_id}', 'DELETE'] as const
}

export function getDeleteImportsImagesOperationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.imports.images>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.imports.images>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImportsImagesOperationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports.images(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImportsImagesOperationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.imports.images>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.imports.images>['delete']>[1]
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
  const mutationDefaults = getDeleteImportsImagesOperationIdMutationOptions<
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

export function getImportsImagesOperationIdDockerfileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
) {
  return ['imports', '/imports/images/{operation_id}/dockerfile', toValue(params)] as const
}

export function getImportsImagesOperationIdDockerfileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: Parameters<ReturnType<typeof client.imports.images>['dockerfile']['get']>[0],
) {
  return {
    queryKey: computed(() => getImportsImagesOperationIdDockerfileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .dockerfile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImportsImagesOperationIdDockerfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportsImagesOperationIdDockerfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['dockerfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImportsImagesOperationIdDockerfileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.imports
          .images(toValue(params))
          .dockerfile.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostImportsImagesOperationIdDockerfileMutationKey() {
  return ['imports', '/imports/images/{operation_id}/dockerfile', 'POST'] as const
}

export function getPostImportsImagesOperationIdDockerfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.imports.images>['dockerfile']['post']>[0]
      options?: Parameters<ReturnType<typeof client.imports.images>['dockerfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportsImagesOperationIdDockerfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .dockerfile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportsImagesOperationIdDockerfile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.imports.images>['dockerfile']['post']>[0]
            options?: Parameters<ReturnType<typeof client.imports.images>['dockerfile']['post']>[1]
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
  const mutationDefaults = getPostImportsImagesOperationIdDockerfileMutationOptions<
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

export function getImportsImagesOperationIdImageConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
) {
  return ['imports', '/imports/images/{operation_id}/image_config', toValue(params)] as const
}

export function getImportsImagesOperationIdImageConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: Parameters<ReturnType<typeof client.imports.images>['image_config']['get']>[0],
) {
  return {
    queryKey: computed(() => getImportsImagesOperationIdImageConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .image_config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImportsImagesOperationIdImageConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportsImagesOperationIdImageConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['image_config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImportsImagesOperationIdImageConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.imports
          .images(toValue(params))
          .image_config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostImportsImagesOperationIdImageConfigMutationKey() {
  return ['imports', '/imports/images/{operation_id}/image_config', 'POST'] as const
}

export function getPostImportsImagesOperationIdImageConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.imports.images>['image_config']['post']>[0]
      options?: Parameters<ReturnType<typeof client.imports.images>['image_config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportsImagesOperationIdImageConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .image_config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportsImagesOperationIdImageConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.imports.images>['image_config']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.imports.images>['image_config']['post']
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
  const mutationDefaults = getPostImportsImagesOperationIdImageConfigMutationOptions<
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

export function getImportsImagesOperationIdManifestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
) {
  return ['imports', '/imports/images/{operation_id}/manifest', toValue(params)] as const
}

export function getImportsImagesOperationIdManifestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: Parameters<ReturnType<typeof client.imports.images>['manifest']['get']>[0],
) {
  return {
    queryKey: computed(() => getImportsImagesOperationIdManifestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .manifest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImportsImagesOperationIdManifest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportsImagesOperationIdManifestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['manifest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImportsImagesOperationIdManifestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.imports
          .images(toValue(params))
          .manifest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostImportsImagesOperationIdManifestMutationKey() {
  return ['imports', '/imports/images/{operation_id}/manifest', 'POST'] as const
}

export function getPostImportsImagesOperationIdManifestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.imports.images>['manifest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.imports.images>['manifest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportsImagesOperationIdManifestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .manifest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportsImagesOperationIdManifest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.imports.images>['manifest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.imports.images>['manifest']['post']>[1]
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
  const mutationDefaults = getPostImportsImagesOperationIdManifestMutationOptions<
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

export function getImportsImagesOperationIdPackagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
) {
  return ['imports', '/imports/images/{operation_id}/packages', toValue(params)] as const
}

export function getImportsImagesOperationIdPackagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: Parameters<ReturnType<typeof client.imports.images>['packages']['get']>[0],
) {
  return {
    queryKey: computed(() => getImportsImagesOperationIdPackagesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .packages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImportsImagesOperationIdPackages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportsImagesOperationIdPackagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['packages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImportsImagesOperationIdPackagesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.imports
          .images(toValue(params))
          .packages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostImportsImagesOperationIdPackagesMutationKey() {
  return ['imports', '/imports/images/{operation_id}/packages', 'POST'] as const
}

export function getPostImportsImagesOperationIdPackagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.imports.images>['packages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.imports.images>['packages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportsImagesOperationIdPackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .packages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportsImagesOperationIdPackages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.imports.images>['packages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.imports.images>['packages']['post']>[1]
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
  const mutationDefaults = getPostImportsImagesOperationIdPackagesMutationOptions<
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

export function getImportsImagesOperationIdParentManifestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
) {
  return ['imports', '/imports/images/{operation_id}/parent_manifest', toValue(params)] as const
}

export function getImportsImagesOperationIdParentManifestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: Parameters<ReturnType<typeof client.imports.images>['parent_manifest']['get']>[0],
) {
  return {
    queryKey: computed(() => getImportsImagesOperationIdParentManifestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .parent_manifest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImportsImagesOperationIdParentManifest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImportsImagesOperationIdParentManifestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['parent_manifest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImportsImagesOperationIdParentManifestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.imports
          .images(toValue(params))
          .parent_manifest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostImportsImagesOperationIdParentManifestMutationKey() {
  return ['imports', '/imports/images/{operation_id}/parent_manifest', 'POST'] as const
}

export function getPostImportsImagesOperationIdParentManifestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.imports.images>['parent_manifest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.imports.images>['parent_manifest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportsImagesOperationIdParentManifestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports
        .images(toValue(params))
        .parent_manifest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportsImagesOperationIdParentManifest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.imports.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.imports.images>['parent_manifest']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.imports.images>['parent_manifest']['post']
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
  const mutationDefaults = getPostImportsImagesOperationIdParentManifestMutationOptions<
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

export function getPostOauthTokenMutationKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function getPostOauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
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
  const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPoliciesQueryKey(options?: Parameters<typeof client.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policies', '/policies', keyArgs] as const
}

export function getPoliciesQueryOptions(options?: Parameters<typeof client.policies.get>[0]) {
  return {
    queryKey: getPoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePolicies<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
          ReturnType<typeof getPoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.policies.get({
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

export function getPostPoliciesMutationKey() {
  return ['policies', '/policies', 'POST'] as const
}

export function getPostPoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.policies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.policies.post>[0]
      options?: Parameters<typeof client.policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.policies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.policies.post>[0]
            options?: Parameters<typeof client.policies.post>[1]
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
  const mutationDefaults = getPostPoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPoliciesPolicyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.policies>[0]>,
  options?: Parameters<ReturnType<typeof client.policies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policies', '/policies/{policyId}', toValue(params), keyArgs] as const
}

export function getPoliciesPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.policies>[0]>,
  options?: Parameters<ReturnType<typeof client.policies>['get']>[0],
) {
  return {
    queryKey: computed(() => getPoliciesPolicyIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .policies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePoliciesPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.policies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPoliciesPolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPoliciesPolicyIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .policies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPoliciesPolicyIdMutationKey() {
  return ['policies', '/policies/{policyId}', 'PUT'] as const
}

export function getPutPoliciesPolicyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.policies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.policies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.policies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPoliciesPolicyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.policies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['put']>[1]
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
  const mutationDefaults = getPutPoliciesPolicyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePoliciesPolicyIdMutationKey() {
  return ['policies', '/policies/{policyId}', 'DELETE'] as const
}

export function getDeletePoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.policies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePoliciesPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.policies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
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
  const mutationDefaults = getDeletePoliciesPolicyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueryImagesByPackageQueryKey(
  options: Parameters<typeof client.query.images.by_package.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/images/by_package', keyArgs] as const
}

export function getQueryImagesByPackageQueryOptions(
  options: Parameters<typeof client.query.images.by_package.get>[0],
) {
  return {
    queryKey: getQueryImagesByPackageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query.images.by_package.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueryImagesByPackage<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.images.by_package.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.images.by_package.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.query.images.by_package.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.query.images.by_package.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueryImagesByPackageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.images.by_package.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueryImagesByPackageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query.images.by_package.get({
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

export function getQueryImagesByVulnerabilityQueryKey(
  options: Parameters<typeof client.query.images.by_vulnerability.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/images/by_vulnerability', keyArgs] as const
}

export function getQueryImagesByVulnerabilityQueryOptions(
  options: Parameters<typeof client.query.images.by_vulnerability.get>[0],
) {
  return {
    queryKey: getQueryImagesByVulnerabilityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query.images.by_vulnerability.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueryImagesByVulnerability<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.images.by_vulnerability.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.query.images.by_vulnerability.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.query.images.by_vulnerability.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.query.images.by_vulnerability.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueryImagesByVulnerabilityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.images.by_vulnerability.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueryImagesByVulnerabilityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query.images.by_vulnerability.get({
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

export function getQueryVulnerabilitiesQueryKey(
  options: Parameters<typeof client.query.vulnerabilities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/vulnerabilities', keyArgs] as const
}

export function getQueryVulnerabilitiesQueryOptions(
  options: Parameters<typeof client.query.vulnerabilities.get>[0],
) {
  return {
    queryKey: getQueryVulnerabilitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query.vulnerabilities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueryVulnerabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.vulnerabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.vulnerabilities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.query.vulnerabilities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.query.vulnerabilities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueryVulnerabilitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.vulnerabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueryVulnerabilitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query.vulnerabilities.get({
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

export function getRegistriesQueryKey() {
  return ['registries', '/registries'] as const
}

export function getRegistriesQueryOptions(options?: Parameters<typeof client.registries.get>[0]) {
  return {
    queryKey: getRegistriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegistries<
  TData = Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
          ReturnType<typeof getRegistriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegistriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registries.get({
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

export function getPostRegistriesMutationKey() {
  return ['registries', '/registries', 'POST'] as const
}

export function getPostRegistriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.registries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.registries.post>[0]
      options?: Parameters<typeof client.registries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistries<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.registries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.registries.post>[0]
            options?: Parameters<typeof client.registries.post>[1]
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
  const mutationDefaults = getPostRegistriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRegistriesRegistryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
) {
  return ['registries', '/registries/{registry}', toValue(params)] as const
}

export function getRegistriesRegistryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
  options?: Parameters<ReturnType<typeof client.registries>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistriesRegistryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistriesRegistry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistriesRegistryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistriesRegistryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRegistriesRegistryMutationKey() {
  return ['registries', '/registries/{registry}', 'PUT'] as const
}

export function getPutRegistriesRegistryMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registries>['put']>[0]
      options?: Parameters<ReturnType<typeof client.registries>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRegistriesRegistryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registries(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRegistriesRegistry<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.registries>['put']>[0]
            options?: Parameters<ReturnType<typeof client.registries>['put']>[1]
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
  const mutationDefaults = getPutRegistriesRegistryMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRegistriesRegistryMutationKey() {
  return ['registries', '/registries/{registry}', 'DELETE'] as const
}

export function getDeleteRegistriesRegistryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.registries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.registries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRegistriesRegistryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registries(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRegistriesRegistry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.registries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.registries>['delete']>[1]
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
  const mutationDefaults = getDeleteRegistriesRegistryMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getPostRepositoriesMutationKey() {
  return ['repositories', '/repositories', 'POST'] as const
}

export function getPostRepositoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.repositories.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.repositories.post>[0]
      options: Parameters<typeof client.repositories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.repositories.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.repositories.post>[0]
            options: Parameters<typeof client.repositories.post>[1]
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
  const mutationDefaults = getPostRepositoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions(options?: Parameters<typeof client.status.get>[0]) {
  return {
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.get({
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

export function getSubscriptionsQueryKey(options?: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
}

export function getSubscriptionsQueryOptions(
  options?: Parameters<typeof client.subscriptions.get>[0],
) {
  return {
    queryKey: getSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          ReturnType<typeof getSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscriptions.get({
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

export function usePostSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subscriptions.post>[0]
            options?: Parameters<typeof client.subscriptions.post>[1]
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
  const mutationDefaults = getPostSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}', toValue(params)] as const
}

export function getSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsSubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsSubscriptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSubscriptionsSubscriptionIdMutationKey() {
  return ['subscriptions', '/subscriptions/{subscriptionId}', 'PUT'] as const
}

export function getPutSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
    mutationKey: getPutSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSubscriptionsSubscriptionIdMutationOptions<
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

export function getDeleteSubscriptionsSubscriptionIdMutationKey() {
  return ['subscriptions', '/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
    mutationKey: getDeleteSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSubscriptionsSubscriptionIdMutationOptions<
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

export function getSummariesImagetagsQueryKey(
  options?: Parameters<typeof client.summaries.imagetags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['summaries', '/summaries/imagetags', keyArgs] as const
}

export function getSummariesImagetagsQueryOptions(
  options?: Parameters<typeof client.summaries.imagetags.get>[0],
) {
  return {
    queryKey: getSummariesImagetagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.summaries.imagetags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSummariesImagetags<
  TData = Extract<
    Awaited<ReturnType<typeof client.summaries.imagetags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.summaries.imagetags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.summaries.imagetags.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.summaries.imagetags.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSummariesImagetagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.summaries.imagetags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSummariesImagetagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.summaries.imagetags.get({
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

export function getSystemQueryKey() {
  return ['system', '/system'] as const
}

export function getSystemQueryOptions(options?: Parameters<typeof client.system.get>[0]) {
  return {
    queryKey: getSystemQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystem<
  TData = Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.get({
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

export function getSystemErrorCodesQueryKey() {
  return ['system', '/system/error_codes'] as const
}

export function getSystemErrorCodesQueryOptions(
  options?: Parameters<typeof client.system.error_codes.get>[0],
) {
  return {
    queryKey: getSystemErrorCodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.error_codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemErrorCodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.error_codes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.error_codes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.error_codes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.system.error_codes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemErrorCodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.error_codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemErrorCodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.error_codes.get({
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

export function getSystemFeedsQueryKey() {
  return ['system', '/system/feeds'] as const
}

export function getSystemFeedsQueryOptions(
  options?: Parameters<typeof client.system.feeds.get>[0],
) {
  return {
    queryKey: getSystemFeedsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.feeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.system.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.feeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.feeds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.feeds.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemFeedsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemFeedsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.feeds.get({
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

export function getPostSystemFeedsMutationKey() {
  return ['system', '/system/feeds', 'POST'] as const
}

export function getPostSystemFeedsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.feeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.feeds.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.system.feeds.post>[0]
      options?: Parameters<typeof client.system.feeds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemFeedsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.feeds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.system.feeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.system.feeds.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.system.feeds.post>[0]
            options?: Parameters<typeof client.system.feeds.post>[1]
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
  const mutationDefaults = getPostSystemFeedsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSystemFeedsFeedMutationKey() {
  return ['system', '/system/feeds/{feed}', 'PUT'] as const
}

export function getPutSystemFeedsFeedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.feeds>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.system.feeds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.system.feeds>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.system.feeds>['put']>[0]
      options: Parameters<ReturnType<typeof client.system.feeds>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSystemFeedsFeedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.feeds(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSystemFeedsFeed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.feeds>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.feeds>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.system.feeds>['put']>[0]
            options: Parameters<ReturnType<typeof client.system.feeds>['put']>[1]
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
  const mutationDefaults = getPutSystemFeedsFeedMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSystemFeedsFeedMutationKey() {
  return ['system', '/system/feeds/{feed}', 'DELETE'] as const
}

export function getDeleteSystemFeedsFeedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.feeds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.system.feeds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.system.feeds>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.system.feeds>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.system.feeds>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSystemFeedsFeedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.feeds(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSystemFeedsFeed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.feeds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.feeds>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.system.feeds>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.system.feeds>['delete']>[1]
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
  const mutationDefaults = getDeleteSystemFeedsFeedMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSystemFeedsFeedGroupMutationKey() {
  return ['system', '/system/feeds/{feed}/{group}', 'PUT'] as const
}

export function getPutSystemFeedsFeedGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.feeds>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.feeds>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.feeds>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.feeds>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.system.feeds>>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.system.feeds>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSystemFeedsFeedGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system
        .feeds(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSystemFeedsFeedGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.feeds>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.feeds>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.feeds>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.feeds>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.system.feeds>>['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.system.feeds>>['put']>[1]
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
  const mutationDefaults = getPutSystemFeedsFeedGroupMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSystemFeedsFeedGroupMutationKey() {
  return ['system', '/system/feeds/{feed}/{group}', 'DELETE'] as const
}

export function getDeleteSystemFeedsFeedGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.feeds>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.feeds>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.feeds>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.feeds>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.system.feeds>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.system.feeds>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSystemFeedsFeedGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system
        .feeds(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSystemFeedsFeedGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.feeds>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.feeds>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.feeds>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.feeds>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.system.feeds>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.system.feeds>>['delete']>[1]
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
  const mutationDefaults = getDeleteSystemFeedsFeedGroupMutationOptions<TError, TOnMutateResult>(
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

export function getSystemPolicySpecQueryKey() {
  return ['system', '/system/policy_spec'] as const
}

export function getSystemPolicySpecQueryOptions(
  options?: Parameters<typeof client.system.policy_spec.get>[0],
) {
  return {
    queryKey: getSystemPolicySpecQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.policy_spec.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemPolicySpec<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.policy_spec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.policy_spec.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.policy_spec.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.system.policy_spec.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemPolicySpecQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.policy_spec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemPolicySpecQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.policy_spec.get({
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

export function getSystemServicesQueryKey() {
  return ['system', '/system/services'] as const
}

export function getSystemServicesQueryOptions(
  options?: Parameters<typeof client.system.services.get>[0],
) {
  return {
    queryKey: getSystemServicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemServices<
  TData = Extract<Awaited<ReturnType<typeof client.system.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.services.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemServicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.services.get({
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

export function getSystemServicesServicenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.system.services>[0]>,
) {
  return ['system', '/system/services/{servicename}', toValue(params)] as const
}

export function getSystemServicesServicenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.system.services>[0]>,
  options?: Parameters<ReturnType<typeof client.system.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getSystemServicesServicenameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSystemServicesServicename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.services>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemServicesServicenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.system.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSystemServicesServicenameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSystemServicesServicenameHostidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.system.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.services>>[0]>,
) {
  return [
    'system',
    '/system/services/{servicename}/{hostid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSystemServicesServicenameHostidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.system.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.services>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.system.services>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSystemServicesServicenameHostidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system
        .services(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSystemServicesServicenameHostid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.services>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemServicesServicenameHostidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.system.services>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSystemServicesServicenameHostidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system
          .services(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSystemServicesServicenameHostidMutationKey() {
  return ['system', '/system/services/{servicename}/{hostid}', 'DELETE'] as const
}

export function getDeleteSystemServicesServicenameHostidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.services>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.system.services>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.system.services>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSystemServicesServicenameHostidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system
        .services(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSystemServicesServicenameHostid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.services>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.system.services>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.system.services>>['delete']>[1]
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
  const mutationDefaults = getDeleteSystemServicesServicenameHostidMutationOptions<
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

export function getPostSystemWebhooksWebhookTypeTestMutationKey() {
  return ['system', '/system/webhooks/{webhook_type}/test', 'POST'] as const
}

export function getPostSystemWebhooksWebhookTypeTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.webhooks>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.system.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.system.webhooks>['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.system.webhooks>['test']['post']>[0]
      options?: Parameters<ReturnType<typeof client.system.webhooks>['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemWebhooksWebhookTypeTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.webhooks(toValue(params)).test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemWebhooksWebhookTypeTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.webhooks>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.webhooks>['test']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.system.webhooks>['test']['post']>[0]
            options?: Parameters<ReturnType<typeof client.system.webhooks>['test']['post']>[1]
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
  const mutationDefaults = getPostSystemWebhooksWebhookTypeTestMutationOptions<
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

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions(options?: Parameters<typeof client.user.get>[0]) {
  return {
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          ReturnType<typeof getUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.get({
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

export function getUserCredentialsQueryKey() {
  return ['user', '/user/credentials'] as const
}

export function getUserCredentialsQueryOptions(
  options?: Parameters<typeof client.user.credentials.get>[0],
) {
  return {
    queryKey: getUserCredentialsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserCredentials<
  TData = Extract<Awaited<ReturnType<typeof client.user.credentials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.credentials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.credentials.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.credentials.get>>, { error: null }>['data'],
          ReturnType<typeof getUserCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserCredentialsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.credentials.get({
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

export function getPostUserCredentialsMutationKey() {
  return ['user', '/user/credentials', 'POST'] as const
}

export function getPostUserCredentialsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.credentials.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.credentials.post>[0]
      options?: Parameters<typeof client.user.credentials.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.user.credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.credentials.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.user.credentials.post>[0]
            options?: Parameters<typeof client.user.credentials.post>[1]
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
  const mutationDefaults = getPostUserCredentialsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions(options?: Parameters<typeof client.version.get>[0]) {
  return {
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          ReturnType<typeof getVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.version.get({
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
