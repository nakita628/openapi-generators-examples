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

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function getAccountsQueryKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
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
    const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountsAccountnameQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountname}', params] as const
}

export function getAccountsAccountnameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountnameQueryKey>
  >({
    queryKey: getAccountsAccountnameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountnameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountnameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountsAccountname<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountsAccountnameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAccountsAccountnameState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountsAccountnameStateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountsAccountnameUsersQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountname}/users', params] as const
}

export function getAccountsAccountnameUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountnameUsersQueryKey>
  >({
    queryKey: getAccountsAccountnameUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountnameUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountnameUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountnameUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.accounts>[0]) {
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
      const { data, error } = await client.accounts(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountsAccountnameUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountnameUsersMutationOptions<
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

export function getAccountsAccountnameUsersUsernameQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
) {
  return ['accounts', '/accounts/{accountname}/users/{username}', params, params2] as const
}

export function getAccountsAccountnameUsersUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountnameUsersUsernameQueryKey>
  >({
    queryKey: getAccountsAccountnameUsersUsernameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountnameUsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountnameUsersUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountnameUsersUsernameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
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
      const { data, error } = await client.accounts(params).users(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountsAccountnameUsersUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountsAccountnameUsersUsernameMutationOptions<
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

export function getAccountsAccountnameUsersUsernameCredentialsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
) {
  return [
    'accounts',
    '/accounts/{accountname}/users/{username}/credentials',
    params,
    params2,
  ] as const
}

export function getAccountsAccountnameUsersUsernameCredentialsQueryOptions<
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
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountnameUsersUsernameCredentialsQueryKey>
  >({
    queryKey: getAccountsAccountnameUsersUsernameCredentialsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .users(params2)
        .credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountnameUsersUsernameCredentials<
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
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAccountsAccountnameUsersUsernameCredentialsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountnameUsersUsernameCredentialsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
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
        .accounts(params)
        .users(params2)
        .credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountsAccountnameUsersUsernameCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountnameUsersUsernameCredentialsMutationOptions<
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
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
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
        .accounts(params)
        .users(params2)
        .credentials.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountsAccountnameUsersUsernameCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['credentials']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountsAccountnameUsersUsernameCredentialsMutationOptions<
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

export function getArchivesQueryKey() {
  return ['archives', '/archives'] as const
}

export function getArchivesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.get>>['error'], null>,
>(options?: Parameters<typeof client.archives.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArchivesQueryKey>
  >({
    queryKey: getArchivesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createArchives<
  TData = Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.archives.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getArchivesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archives.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArchivesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getArchivesImagesQueryKey() {
  return ['archives', '/archives/images'] as const
}

export function getArchivesImagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.archives.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.images.get>>['error'], null>,
>(options?: Parameters<typeof client.archives.images.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.archives.images.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArchivesImagesQueryKey>
  >({
    queryKey: getArchivesImagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archives.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createArchivesImages<
  TData = Extract<Awaited<ReturnType<typeof client.archives.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.images.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.archives.images.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getArchivesImagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archives.images.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArchivesImagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostArchivesImages<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.archives.images.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.archives.images.post>[0]
            options?: Parameters<typeof client.archives.images.post>[1]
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
    const mutationDefaults = getPostArchivesImagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getArchivesImagesImageDigestQueryKey(
  params: Parameters<typeof client.archives.images>[0],
) {
  return ['archives', '/archives/images/{imageDigest}', params] as const
}

export function getArchivesImagesImageDigestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.archives.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.archives.images>[0],
  options?: Parameters<ReturnType<typeof client.archives.images>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.archives.images>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArchivesImagesImageDigestQueryKey>
  >({
    queryKey: getArchivesImagesImageDigestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archives
        .images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArchivesImagesImageDigest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.archives.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.images>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.archives.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.archives.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArchivesImagesImageDigestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.archives.images>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArchivesImagesImageDigestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.archives.images>[0]) {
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
      const { data, error } = await client.archives.images(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteArchivesImagesImageDigest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.images>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.archives.images>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteArchivesImagesImageDigestMutationOptions<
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

export function getArchivesRulesQueryKey(
  options?: Parameters<typeof client.archives.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archives', '/archives/rules', keyArgs] as const
}

export function getArchivesRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.archives.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.archives.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.archives.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArchivesRulesQueryKey>
  >({
    queryKey: getArchivesRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archives.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createArchivesRules<
  TData = Extract<Awaited<ReturnType<typeof client.archives.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.rules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.archives.rules.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getArchivesRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archives.rules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArchivesRulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostArchivesRules<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.archives.rules.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.archives.rules.post>[0]
            options?: Parameters<typeof client.archives.rules.post>[1]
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
    const mutationDefaults = getPostArchivesRulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getArchivesRulesRuleIdQueryKey(
  params: Parameters<typeof client.archives.rules>[0],
) {
  return ['archives', '/archives/rules/{ruleId}', params] as const
}

export function getArchivesRulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.archives.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.archives.rules>[0],
  options?: Parameters<ReturnType<typeof client.archives.rules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.archives.rules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArchivesRulesRuleIdQueryKey>
  >({
    queryKey: getArchivesRulesRuleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archives
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArchivesRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.archives.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.rules>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.archives.rules>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.archives.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArchivesRulesRuleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.archives.rules>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArchivesRulesRuleIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.archives.rules>[0]) {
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
      const { data, error } = await client.archives.rules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteArchivesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.archives.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.archives.rules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteArchivesRulesRuleIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventTypesQueryKey() {
  return ['event_types', '/event_types'] as const
}

export function getEventTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.event_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_types.get>>['error'], null>,
>(options?: Parameters<typeof client.event_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.event_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventTypesQueryKey>
  >({
    queryKey: getEventTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.event_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventTypes<
  TData = Extract<Awaited<ReturnType<typeof client.event_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.event_types.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.event_types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDeleteEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.events.delete>[0]
            options?: Parameters<typeof client.events.delete>[1]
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
    const mutationDefaults = getDeleteEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventsEventIdQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{eventId}', params] as const
}

export function getEventsEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdQueryKey>
  >({
    queryKey: getEventsEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsEventIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsEventIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteEventsEventIdMutationKey() {
  return ['events', '/events/{eventId}', 'DELETE'] as const
}

export function getDeleteEventsEventIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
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
      const { data, error } = await client.events(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEventsEventId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEventsEventIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getImagesQueryKey(options?: Parameters<typeof client.images.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['images', '/images', keyArgs] as const
}

export function getImagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(options?: Parameters<typeof client.images.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesQueryKey>
  >({
    queryKey: getImagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createImages<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getImagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.images.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostImages<
  TError = Exclude<Awaited<ReturnType<typeof client.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.images.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.images.post>[0]
            options?: Parameters<typeof client.images.post>[1]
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
    const mutationDefaults = getPostImagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteImages<
  TError = Exclude<Awaited<ReturnType<typeof client.images.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.images.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.images.delete>[0]
            options: Parameters<typeof client.images.delete>[1]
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
    const mutationDefaults = getDeleteImagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getImagesByIdImageIdQueryKey(params: Parameters<typeof client.images.by_id>[0]) {
  return ['images', '/images/by_id/{imageId}', params] as const
}

export function getImagesByIdImageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images.by_id>[0],
  options?: Parameters<ReturnType<typeof client.images.by_id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images.by_id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesByIdImageIdQueryKey>
  >({
    queryKey: getImagesByIdImageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images
        .by_id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesByIdImageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images.by_id>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesByIdImageIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images.by_id>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesByIdImageIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.images.by_id>[0]) {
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
      const { data, error } = await client.images.by_id(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteImagesByIdImageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.images.by_id>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteImagesByIdImageIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getImagesByIdImageIdCheckQueryKey(
  params: Parameters<typeof client.images.by_id>[0],
  options: Parameters<ReturnType<typeof client.images.by_id>['check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['images', '/images/by_id/{imageId}/check', params, keyArgs] as const
}

export function getImagesByIdImageIdCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images.by_id>[0],
  options: Parameters<ReturnType<typeof client.images.by_id>['check']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images.by_id>['check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesByIdImageIdCheckQueryKey>
  >({
    queryKey: getImagesByIdImageIdCheckQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images
        .by_id(params)
        .check.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesByIdImageIdCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['check']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images.by_id>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesByIdImageIdCheckQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.images.by_id>['check']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getImagesByIdImageIdCheckQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesByIdImageIdContentQueryKey(
  params: Parameters<typeof client.images.by_id>[0],
) {
  return ['images', '/images/by_id/{imageId}/content', params] as const
}

export function getImagesByIdImageIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images.by_id>[0],
  options?: Parameters<ReturnType<typeof client.images.by_id>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesByIdImageIdContentQueryKey>
  >({
    queryKey: getImagesByIdImageIdContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images
        .by_id(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesByIdImageIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images.by_id>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesByIdImageIdContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images.by_id>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesByIdImageIdContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesByIdImageIdContentFilesQueryKey(
  params: Parameters<typeof client.images.by_id>[0],
) {
  return ['images', '/images/by_id/{imageId}/content/files', params] as const
}

export function getImagesByIdImageIdContentFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images.by_id>[0],
  options?: Parameters<ReturnType<typeof client.images.by_id>['content']['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesByIdImageIdContentFilesQueryKey>
  >({
    queryKey: getImagesByIdImageIdContentFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images
        .by_id(params)
        .content.files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesByIdImageIdContentFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images.by_id>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesByIdImageIdContentFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images.by_id>['content']['files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesByIdImageIdContentFilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesByIdImageIdContentJavaQueryKey(
  params: Parameters<typeof client.images.by_id>[0],
) {
  return ['images', '/images/by_id/{imageId}/content/java', params] as const
}

export function getImagesByIdImageIdContentJavaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['java']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['java']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images.by_id>[0],
  options?: Parameters<ReturnType<typeof client.images.by_id>['content']['java']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['java']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesByIdImageIdContentJavaQueryKey>
  >({
    queryKey: getImagesByIdImageIdContentJavaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images
        .by_id(params)
        .content.java.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesByIdImageIdContentJava<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['java']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['java']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images.by_id>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['content']['java']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesByIdImageIdContentJavaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images.by_id>['content']['java']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesByIdImageIdContentJavaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesByIdImageIdContentCtypeQueryKey(
  params: Parameters<typeof client.images.by_id>[0],
  params2: Parameters<ReturnType<typeof client.images.by_id>['content']>[0],
) {
  return ['images', '/images/by_id/{imageId}/content/{ctype}', params, params2] as const
}

export function getImagesByIdImageIdContentCtypeQueryOptions<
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
  params: Parameters<typeof client.images.by_id>[0],
  params2: Parameters<ReturnType<typeof client.images.by_id>['content']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.images.by_id>['content']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['content']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesByIdImageIdContentCtypeQueryKey>
  >({
    queryKey: getImagesByIdImageIdContentCtypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images
        .by_id(params)
        .content(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesByIdImageIdContentCtype<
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
  params: () => Parameters<typeof client.images.by_id>[0],
  params2: () => Parameters<ReturnType<typeof client.images.by_id>['content']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['content']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesByIdImageIdContentCtypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.images.by_id>['content']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesByIdImageIdContentCtypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getImagesByIdImageIdVulnQueryKey(
  params: Parameters<typeof client.images.by_id>[0],
) {
  return ['images', '/images/by_id/{imageId}/vuln', params] as const
}

export function getImagesByIdImageIdVulnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['vuln']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['vuln']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images.by_id>[0],
  options?: Parameters<ReturnType<typeof client.images.by_id>['vuln']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images.by_id>['vuln']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesByIdImageIdVulnQueryKey>
  >({
    queryKey: getImagesByIdImageIdVulnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images
        .by_id(params)
        .vuln.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesByIdImageIdVuln<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['vuln']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images.by_id>['vuln']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images.by_id>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images.by_id>['vuln']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesByIdImageIdVulnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images.by_id>['vuln']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesByIdImageIdVulnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesByIdImageIdVulnVtypeQueryKey(
  params: Parameters<typeof client.images.by_id>[0],
  params2: Parameters<ReturnType<typeof client.images.by_id>['vuln']>[0],
) {
  return ['images', '/images/by_id/{imageId}/vuln/{vtype}', params, params2] as const
}

export function getImagesByIdImageIdVulnVtypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images.by_id>[0],
  params2: Parameters<ReturnType<typeof client.images.by_id>['vuln']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesByIdImageIdVulnVtypeQueryKey>
  >({
    queryKey: getImagesByIdImageIdVulnVtypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images
        .by_id(params)
        .vuln(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesByIdImageIdVulnVtype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images.by_id>[0],
  params2: () => Parameters<ReturnType<typeof client.images.by_id>['vuln']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesByIdImageIdVulnVtypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.images.by_id>['vuln']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesByIdImageIdVulnVtypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestQueryKey(params: Parameters<typeof client.images>[0]) {
  return ['images', '/images/{imageDigest}', params] as const
}

export function getImagesImageDigestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestQueryKey>
  >({
    queryKey: getImagesImageDigestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesImageDigestQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteImagesImageDigestMutationKey() {
  return ['images', '/images/{imageDigest}', 'DELETE'] as const
}

export function getDeleteImagesImageDigestMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.images>[0]) {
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
      const { data, error } = await client.images(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteImagesImageDigest<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteImagesImageDigestMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getImagesImageDigestArtifactsFileContentSearchQueryKey(
  params: Parameters<typeof client.images>[0],
) {
  return ['images', '/images/{imageDigest}/artifacts/file_content_search', params] as const
}

export function getImagesImageDigestArtifactsFileContentSearchQueryOptions<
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
  params: Parameters<typeof client.images>[0],
  options?: Parameters<
    ReturnType<typeof client.images>['artifacts']['file_content_search']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.images>['artifacts']['file_content_search']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestArtifactsFileContentSearchQueryKey>
  >({
    queryKey: getImagesImageDigestArtifactsFileContentSearchQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .artifacts.file_content_search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestArtifactsFileContentSearch<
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
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getImagesImageDigestArtifactsFileContentSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.images>['artifacts']['file_content_search']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestArtifactsFileContentSearchQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestArtifactsRetrievedFilesQueryKey(
  params: Parameters<typeof client.images>[0],
) {
  return ['images', '/images/{imageDigest}/artifacts/retrieved_files', params] as const
}

export function getImagesImageDigestArtifactsRetrievedFilesQueryOptions<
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
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['artifacts']['retrieved_files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['artifacts']['retrieved_files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestArtifactsRetrievedFilesQueryKey>
  >({
    queryKey: getImagesImageDigestArtifactsRetrievedFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .artifacts.retrieved_files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestArtifactsRetrievedFiles<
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
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.images>['artifacts']['retrieved_files']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestArtifactsRetrievedFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['artifacts']['retrieved_files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestArtifactsRetrievedFilesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestArtifactsSecretSearchQueryKey(
  params: Parameters<typeof client.images>[0],
) {
  return ['images', '/images/{imageDigest}/artifacts/secret_search', params] as const
}

export function getImagesImageDigestArtifactsSecretSearchQueryOptions<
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
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['artifacts']['secret_search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['artifacts']['secret_search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestArtifactsSecretSearchQueryKey>
  >({
    queryKey: getImagesImageDigestArtifactsSecretSearchQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .artifacts.secret_search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestArtifactsSecretSearch<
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
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.images>['artifacts']['secret_search']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestArtifactsSecretSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['artifacts']['secret_search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestArtifactsSecretSearchQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestCheckQueryKey(
  params: Parameters<typeof client.images>[0],
  options: Parameters<ReturnType<typeof client.images>['check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['images', '/images/{imageDigest}/check', params, keyArgs] as const
}

export function getImagesImageDigestCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  options: Parameters<ReturnType<typeof client.images>['check']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestCheckQueryKey>
  >({
    queryKey: getImagesImageDigestCheckQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .check.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['check']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestCheckQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.images>['check']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getImagesImageDigestCheckQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestContentQueryKey(params: Parameters<typeof client.images>[0]) {
  return ['images', '/images/{imageDigest}/content', params] as const
}

export function getImagesImageDigestContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestContentQueryKey>
  >({
    queryKey: getImagesImageDigestContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestContentFilesQueryKey(
  params: Parameters<typeof client.images>[0],
) {
  return ['images', '/images/{imageDigest}/content/files', params] as const
}

export function getImagesImageDigestContentFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['content']['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['content']['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestContentFilesQueryKey>
  >({
    queryKey: getImagesImageDigestContentFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .content.files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestContentFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestContentFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['content']['files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestContentFilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestContentJavaQueryKey(
  params: Parameters<typeof client.images>[0],
) {
  return ['images', '/images/{imageDigest}/content/java', params] as const
}

export function getImagesImageDigestContentJavaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['java']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['java']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['content']['java']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['content']['java']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestContentJavaQueryKey>
  >({
    queryKey: getImagesImageDigestContentJavaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .content.java.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestContentJava<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['java']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['java']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['java']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestContentJavaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['content']['java']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestContentJavaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestContentMalwareQueryKey(
  params: Parameters<typeof client.images>[0],
) {
  return ['images', '/images/{imageDigest}/content/malware', params] as const
}

export function getImagesImageDigestContentMalwareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['malware']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['malware']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['content']['malware']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['content']['malware']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestContentMalwareQueryKey>
  >({
    queryKey: getImagesImageDigestContentMalwareQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .content.malware.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestContentMalware<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['malware']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['content']['malware']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['content']['malware']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestContentMalwareQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['content']['malware']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestContentMalwareQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestContentCtypeQueryKey(
  params: Parameters<typeof client.images>[0],
  params2: Parameters<ReturnType<typeof client.images>['content']>[0],
) {
  return ['images', '/images/{imageDigest}/content/{ctype}', params, params2] as const
}

export function getImagesImageDigestContentCtypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['content']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['content']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  params2: Parameters<ReturnType<typeof client.images>['content']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.images>['content']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['content']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestContentCtypeQueryKey>
  >({
    queryKey: getImagesImageDigestContentCtypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .content(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestContentCtype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['content']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['content']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  params2: () => Parameters<ReturnType<typeof client.images>['content']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['content']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestContentCtypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.images>['content']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestContentCtypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestMetadataQueryKey(params: Parameters<typeof client.images>[0]) {
  return ['images', '/images/{imageDigest}/metadata', params] as const
}

export function getImagesImageDigestMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestMetadataQueryKey>
  >({
    queryKey: getImagesImageDigestMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestMetadataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestMetadataMtypeQueryKey(
  params: Parameters<typeof client.images>[0],
  params2: Parameters<ReturnType<typeof client.images>['metadata']>[0],
) {
  return ['images', '/images/{imageDigest}/metadata/{mtype}', params, params2] as const
}

export function getImagesImageDigestMetadataMtypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  params2: Parameters<ReturnType<typeof client.images>['metadata']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestMetadataMtypeQueryKey>
  >({
    queryKey: getImagesImageDigestMetadataMtypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .metadata(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestMetadataMtype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  params2: () => Parameters<ReturnType<typeof client.images>['metadata']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestMetadataMtypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.images>['metadata']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestMetadataMtypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestSbomsNativeQueryKey(
  params: Parameters<typeof client.images>[0],
) {
  return ['images', '/images/{imageDigest}/sboms/native', params] as const
}

export function getImagesImageDigestSbomsNativeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['sboms']['native']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['sboms']['native']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['sboms']['native']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['sboms']['native']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestSbomsNativeQueryKey>
  >({
    queryKey: getImagesImageDigestSbomsNativeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .sboms.native.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestSbomsNative<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['sboms']['native']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['sboms']['native']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['sboms']['native']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestSbomsNativeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['sboms']['native']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestSbomsNativeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestVulnQueryKey(params: Parameters<typeof client.images>[0]) {
  return ['images', '/images/{imageDigest}/vuln', params] as const
}

export function getImagesImageDigestVulnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['vuln']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['vuln']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['vuln']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['vuln']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestVulnQueryKey>
  >({
    queryKey: getImagesImageDigestVulnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .vuln.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestVuln<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['vuln']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.images>['vuln']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['vuln']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestVulnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['vuln']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestVulnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesImageDigestVulnVtypeQueryKey(
  params: Parameters<typeof client.images>[0],
  params2: Parameters<ReturnType<typeof client.images>['vuln']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['images', '/images/{imageDigest}/vuln/{vtype}', params, params2, keyArgs] as const
}

export function getImagesImageDigestVulnVtypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.images>[0],
  params2: Parameters<ReturnType<typeof client.images>['vuln']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesImageDigestVulnVtypeQueryKey>
  >({
    queryKey: getImagesImageDigestVulnVtypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .vuln(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImagesImageDigestVulnVtype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.images>[0],
  params2: () => Parameters<ReturnType<typeof client.images>['vuln']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesImageDigestVulnVtypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.images>['vuln']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesImageDigestVulnVtypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostImportImages<
  TError = Exclude<Awaited<ReturnType<typeof client.import.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.import.images.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.import.images.post>[0]
            options?: Parameters<typeof client.import.images.post>[1]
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
    const mutationDefaults = getPostImportImagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getImportsImagesQueryKey() {
  return ['imports', '/imports/images'] as const
}

export function getImportsImagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.imports.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.imports.images.get>>['error'], null>,
>(options?: Parameters<typeof client.imports.images.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.imports.images.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImportsImagesQueryKey>
  >({
    queryKey: getImportsImagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.imports.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createImportsImages<
  TData = Extract<Awaited<ReturnType<typeof client.imports.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.imports.images.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.imports.images.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getImportsImagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.imports.images.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImportsImagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostImportsImages<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.imports.images.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.imports.images.post>[0]
            options?: Parameters<typeof client.imports.images.post>[1]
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
    const mutationDefaults = getPostImportsImagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getImportsImagesOperationIdQueryKey(
  params: Parameters<typeof client.imports.images>[0],
) {
  return ['imports', '/imports/images/{operation_id}', params] as const
}

export function getImportsImagesOperationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.imports.images>[0],
  options?: Parameters<ReturnType<typeof client.imports.images>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImportsImagesOperationIdQueryKey>
  >({
    queryKey: getImportsImagesOperationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.imports
        .images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImportsImagesOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImportsImagesOperationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImportsImagesOperationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.imports.images>[0]) {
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
      const { data, error } = await client.imports.images(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteImportsImagesOperationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteImportsImagesOperationIdMutationOptions<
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

export function getImportsImagesOperationIdDockerfileQueryKey(
  params: Parameters<typeof client.imports.images>[0],
) {
  return ['imports', '/imports/images/{operation_id}/dockerfile', params] as const
}

export function getImportsImagesOperationIdDockerfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.imports.images>[0],
  options?: Parameters<ReturnType<typeof client.imports.images>['dockerfile']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImportsImagesOperationIdDockerfileQueryKey>
  >({
    queryKey: getImportsImagesOperationIdDockerfileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.imports
        .images(params)
        .dockerfile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImportsImagesOperationIdDockerfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImportsImagesOperationIdDockerfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['dockerfile']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImportsImagesOperationIdDockerfileQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.imports.images>[0]) {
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
      const { data, error } = await client.imports.images(params).dockerfile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostImportsImagesOperationIdDockerfile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['dockerfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImportsImagesOperationIdDockerfileMutationOptions<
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

export function getImportsImagesOperationIdImageConfigQueryKey(
  params: Parameters<typeof client.imports.images>[0],
) {
  return ['imports', '/imports/images/{operation_id}/image_config', params] as const
}

export function getImportsImagesOperationIdImageConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.imports.images>[0],
  options?: Parameters<ReturnType<typeof client.imports.images>['image_config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImportsImagesOperationIdImageConfigQueryKey>
  >({
    queryKey: getImportsImagesOperationIdImageConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.imports
        .images(params)
        .image_config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImportsImagesOperationIdImageConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImportsImagesOperationIdImageConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['image_config']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImportsImagesOperationIdImageConfigQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.imports.images>[0]) {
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
      const { data, error } = await client.imports.images(params).image_config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostImportsImagesOperationIdImageConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['image_config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImportsImagesOperationIdImageConfigMutationOptions<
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

export function getImportsImagesOperationIdManifestQueryKey(
  params: Parameters<typeof client.imports.images>[0],
) {
  return ['imports', '/imports/images/{operation_id}/manifest', params] as const
}

export function getImportsImagesOperationIdManifestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.imports.images>[0],
  options?: Parameters<ReturnType<typeof client.imports.images>['manifest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImportsImagesOperationIdManifestQueryKey>
  >({
    queryKey: getImportsImagesOperationIdManifestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.imports
        .images(params)
        .manifest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImportsImagesOperationIdManifest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImportsImagesOperationIdManifestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['manifest']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImportsImagesOperationIdManifestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.imports.images>[0]) {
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
      const { data, error } = await client.imports.images(params).manifest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostImportsImagesOperationIdManifest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['manifest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImportsImagesOperationIdManifestMutationOptions<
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

export function getImportsImagesOperationIdPackagesQueryKey(
  params: Parameters<typeof client.imports.images>[0],
) {
  return ['imports', '/imports/images/{operation_id}/packages', params] as const
}

export function getImportsImagesOperationIdPackagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.imports.images>[0],
  options?: Parameters<ReturnType<typeof client.imports.images>['packages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImportsImagesOperationIdPackagesQueryKey>
  >({
    queryKey: getImportsImagesOperationIdPackagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.imports
        .images(params)
        .packages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImportsImagesOperationIdPackages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImportsImagesOperationIdPackagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['packages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImportsImagesOperationIdPackagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.imports.images>[0]) {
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
      const { data, error } = await client.imports.images(params).packages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostImportsImagesOperationIdPackages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.imports.images>['packages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImportsImagesOperationIdPackagesMutationOptions<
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

export function getImportsImagesOperationIdParentManifestQueryKey(
  params: Parameters<typeof client.imports.images>[0],
) {
  return ['imports', '/imports/images/{operation_id}/parent_manifest', params] as const
}

export function getImportsImagesOperationIdParentManifestQueryOptions<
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
  params: Parameters<typeof client.imports.images>[0],
  options?: Parameters<ReturnType<typeof client.imports.images>['parent_manifest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImportsImagesOperationIdParentManifestQueryKey>
  >({
    queryKey: getImportsImagesOperationIdParentManifestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.imports
        .images(params)
        .parent_manifest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImportsImagesOperationIdParentManifest<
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
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImportsImagesOperationIdParentManifestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.imports.images>['parent_manifest']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImportsImagesOperationIdParentManifestQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.imports.images>[0]) {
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
        .images(params)
        .parent_manifest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostImportsImagesOperationIdParentManifest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.imports.images>['parent_manifest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.imports.images>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostImportsImagesOperationIdParentManifestMutationOptions<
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

export function createPostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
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
    const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPoliciesQueryKey(options?: Parameters<typeof client.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policies', '/policies', keyArgs] as const
}

export function getPoliciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(options?: Parameters<typeof client.policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoliciesQueryKey>
  >({
    queryKey: getPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.policies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.policies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.policies.post>[0]
            options?: Parameters<typeof client.policies.post>[1]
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
    const mutationDefaults = getPostPoliciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPoliciesPolicyIdQueryKey(
  params: Parameters<typeof client.policies>[0],
  options?: Parameters<ReturnType<typeof client.policies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policies', '/policies/{policyId}', params, keyArgs] as const
}

export function getPoliciesPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: Parameters<ReturnType<typeof client.policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoliciesPolicyIdQueryKey>
  >({
    queryKey: getPoliciesPolicyIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPoliciesPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.policies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPoliciesPolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoliciesPolicyIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutPoliciesPolicyIdMutationKey() {
  return ['policies', '/policies/{policyId}', 'PUT'] as const
}

export function getPutPoliciesPolicyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policies>[0]) {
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
      const { data, error } = await client.policies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPoliciesPolicyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPoliciesPolicyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.policies>[0]) {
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
      const { data, error } = await client.policies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePoliciesPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePoliciesPolicyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQueryImagesByPackageQueryKey(
  options: Parameters<typeof client.query.images.by_package.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/images/by_package', keyArgs] as const
}

export function getQueryImagesByPackageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.images.by_package.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.images.by_package.get>>['error'], null>,
>(options: Parameters<typeof client.query.images.by_package.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.query.images.by_package.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueryImagesByPackageQueryKey>
  >({
    queryKey: getQueryImagesByPackageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query.images.by_package.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQueryImagesByPackage<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.images.by_package.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.images.by_package.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.query.images.by_package.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueryImagesByPackageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.images.by_package.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQueryImagesByPackageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getQueryImagesByVulnerabilityQueryKey(
  options: Parameters<typeof client.query.images.by_vulnerability.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/images/by_vulnerability', keyArgs] as const
}

export function getQueryImagesByVulnerabilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.images.by_vulnerability.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.query.images.by_vulnerability.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.query.images.by_vulnerability.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.query.images.by_vulnerability.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueryImagesByVulnerabilityQueryKey>
  >({
    queryKey: getQueryImagesByVulnerabilityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query.images.by_vulnerability.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQueryImagesByVulnerability<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.images.by_vulnerability.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.query.images.by_vulnerability.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.query.images.by_vulnerability.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueryImagesByVulnerabilityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.images.by_vulnerability.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQueryImagesByVulnerabilityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getQueryVulnerabilitiesQueryKey(
  options: Parameters<typeof client.query.vulnerabilities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/vulnerabilities', keyArgs] as const
}

export function getQueryVulnerabilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.vulnerabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.vulnerabilities.get>>['error'], null>,
>(options: Parameters<typeof client.query.vulnerabilities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.query.vulnerabilities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryVulnerabilitiesQueryKey>
  >({
    queryKey: getQueryVulnerabilitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query.vulnerabilities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQueryVulnerabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.vulnerabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.vulnerabilities.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.query.vulnerabilities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueryVulnerabilitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.vulnerabilities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQueryVulnerabilitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRegistriesQueryKey() {
  return ['registries', '/registries'] as const
}

export function getRegistriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registries.get>>['error'], null>,
>(options?: Parameters<typeof client.registries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegistriesQueryKey>
  >({
    queryKey: getRegistriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.registries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRegistries<
  TData = Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRegistriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRegistriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostRegistries<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.registries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.registries.post>[0]
            options?: Parameters<typeof client.registries.post>[1]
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
    const mutationDefaults = getPostRegistriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRegistriesRegistryQueryKey(params: Parameters<typeof client.registries>[0]) {
  return ['registries', '/registries/{registry}', params] as const
}

export function getRegistriesRegistryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.registries>[0],
  options?: Parameters<ReturnType<typeof client.registries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistriesRegistryQueryKey>
  >({
    queryKey: getRegistriesRegistryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistriesRegistry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.registries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistriesRegistryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistriesRegistryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRegistriesRegistryMutationKey() {
  return ['registries', '/registries/{registry}', 'PUT'] as const
}

export function getPutRegistriesRegistryMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registries>[0]) {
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
      const { data, error } = await client.registries(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRegistriesRegistry<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRegistriesRegistryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.registries>[0]) {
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
      const { data, error } = await client.registries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRegistriesRegistry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRegistriesRegistryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.repositories.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.repositories.post>[0]
            options: Parameters<typeof client.repositories.post>[1]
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
    const mutationDefaults = getPostRepositoriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSubscriptionsQueryKey(options?: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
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
    queryKey: getSubscriptionsQueryKey(options),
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

export function getSubscriptionsSubscriptionIdQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}', params] as const
}

export function getSubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
    mutationKey: getPutSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSubscriptionsSubscriptionId<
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
    const mutationDefaults = getPutSubscriptionsSubscriptionIdMutationOptions<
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

export function getDeleteSubscriptionsSubscriptionIdMutationKey() {
  return ['subscriptions', '/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteSubscriptionsSubscriptionIdMutationOptions<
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
    mutationKey: getDeleteSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSubscriptionsSubscriptionId<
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
    const mutationDefaults = getDeleteSubscriptionsSubscriptionIdMutationOptions<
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

export function getSummariesImagetagsQueryKey(
  options?: Parameters<typeof client.summaries.imagetags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['summaries', '/summaries/imagetags', keyArgs] as const
}

export function getSummariesImagetagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.summaries.imagetags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.summaries.imagetags.get>>['error'], null>,
>(options?: Parameters<typeof client.summaries.imagetags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.summaries.imagetags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSummariesImagetagsQueryKey>
  >({
    queryKey: getSummariesImagetagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.summaries.imagetags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSummariesImagetags<
  TData = Extract<
    Awaited<ReturnType<typeof client.summaries.imagetags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.summaries.imagetags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.summaries.imagetags.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSummariesImagetagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.summaries.imagetags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSummariesImagetagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemQueryKey() {
  return ['system', '/system'] as const
}

export function getSystemQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.get>>['error'], null>,
>(options?: Parameters<typeof client.system.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemQueryKey>
  >({
    queryKey: getSystemQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystem<
  TData = Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.system.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemErrorCodesQueryKey() {
  return ['system', '/system/error_codes'] as const
}

export function getSystemErrorCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.error_codes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.error_codes.get>>['error'], null>,
>(options?: Parameters<typeof client.system.error_codes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.error_codes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemErrorCodesQueryKey>
  >({
    queryKey: getSystemErrorCodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.error_codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemErrorCodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.error_codes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.error_codes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.error_codes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemErrorCodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.error_codes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemErrorCodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemFeedsQueryKey() {
  return ['system', '/system/feeds'] as const
}

export function getSystemFeedsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.feeds.get>>['error'], null>,
>(options?: Parameters<typeof client.system.feeds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.feeds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemFeedsQueryKey>
  >({
    queryKey: getSystemFeedsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.feeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.system.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.feeds.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.system.feeds.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemFeedsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.feeds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemFeedsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSystemFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.system.feeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.system.feeds.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.system.feeds.post>[0]
            options?: Parameters<typeof client.system.feeds.post>[1]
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
    const mutationDefaults = getPostSystemFeedsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.system.feeds>[0]) {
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
      const { data, error } = await client.system.feeds(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSystemFeedsFeed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.feeds>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.system.feeds>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSystemFeedsFeedMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.system.feeds>[0]) {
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
      const { data, error } = await client.system.feeds(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSystemFeedsFeed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.feeds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.system.feeds>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSystemFeedsFeedMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.system.feeds>[0],
  params2: Parameters<ReturnType<typeof client.system.feeds>>[0],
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
      const { data, error } = await client.system.feeds(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSystemFeedsFeedGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.feeds>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.system.feeds>[0],
  params2: () => Parameters<ReturnType<typeof client.system.feeds>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSystemFeedsFeedGroupMutationOptions<TError, TOnMutateResult>(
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
  params: Parameters<typeof client.system.feeds>[0],
  params2: Parameters<ReturnType<typeof client.system.feeds>>[0],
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
      const { data, error } = await client.system.feeds(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSystemFeedsFeedGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.feeds>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.system.feeds>[0],
  params2: () => Parameters<ReturnType<typeof client.system.feeds>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSystemFeedsFeedGroupMutationOptions<TError, TOnMutateResult>(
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

export function getSystemPolicySpecQueryKey() {
  return ['system', '/system/policy_spec'] as const
}

export function getSystemPolicySpecQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.policy_spec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.policy_spec.get>>['error'], null>,
>(options?: Parameters<typeof client.system.policy_spec.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.policy_spec.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemPolicySpecQueryKey>
  >({
    queryKey: getSystemPolicySpecQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.policy_spec.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemPolicySpec<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.policy_spec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.policy_spec.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.policy_spec.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemPolicySpecQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.policy_spec.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemPolicySpecQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemServicesQueryKey() {
  return ['system', '/system/services'] as const
}

export function getSystemServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.services.get>>['error'], null>,
>(options?: Parameters<typeof client.system.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemServicesQueryKey>
  >({
    queryKey: getSystemServicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemServices<
  TData = Extract<Awaited<ReturnType<typeof client.system.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.system.services.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemServicesServicenameQueryKey(
  params: Parameters<typeof client.system.services>[0],
) {
  return ['system', '/system/services/{servicename}', params] as const
}

export function getSystemServicesServicenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.services>[0],
  options?: Parameters<ReturnType<typeof client.system.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.system.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemServicesServicenameQueryKey>
  >({
    queryKey: getSystemServicesServicenameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSystemServicesServicename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.services>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.system.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemServicesServicenameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.system.services>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSystemServicesServicenameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSystemServicesServicenameHostidQueryKey(
  params: Parameters<typeof client.system.services>[0],
  params2: Parameters<ReturnType<typeof client.system.services>>[0],
) {
  return ['system', '/system/services/{servicename}/{hostid}', params, params2] as const
}

export function getSystemServicesServicenameHostidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.services>[0],
  params2: Parameters<ReturnType<typeof client.system.services>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.system.services>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemServicesServicenameHostidQueryKey>
  >({
    queryKey: getSystemServicesServicenameHostidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system
        .services(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSystemServicesServicenameHostid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.system.services>[0],
  params2: () => Parameters<ReturnType<typeof client.system.services>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemServicesServicenameHostidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.system.services>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSystemServicesServicenameHostidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.system.services>[0],
  params2: Parameters<ReturnType<typeof client.system.services>>[0],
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
      const { data, error } = await client.system.services(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSystemServicesServicenameHostid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.services>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.system.services>[0],
  params2: () => Parameters<ReturnType<typeof client.system.services>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSystemServicesServicenameHostidMutationOptions<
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

export function getPostSystemWebhooksWebhookTypeTestMutationKey() {
  return ['system', '/system/webhooks/{webhook_type}/test', 'POST'] as const
}

export function getPostSystemWebhooksWebhookTypeTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.webhooks>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.system.webhooks>[0]) {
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
      const { data, error } = await client.system.webhooks(params).test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemWebhooksWebhookTypeTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.webhooks>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.system.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSystemWebhooksWebhookTypeTestMutationOptions<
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

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserCredentialsQueryKey() {
  return ['user', '/user/credentials'] as const
}

export function getUserCredentialsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.credentials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.credentials.get>>['error'], null>,
>(options?: Parameters<typeof client.user.credentials.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.credentials.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserCredentialsQueryKey>
  >({
    queryKey: getUserCredentialsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserCredentials<
  TData = Extract<Awaited<ReturnType<typeof client.user.credentials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.credentials.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.credentials.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserCredentialsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.credentials.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserCredentialsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostUserCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.user.credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserCredentialsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
