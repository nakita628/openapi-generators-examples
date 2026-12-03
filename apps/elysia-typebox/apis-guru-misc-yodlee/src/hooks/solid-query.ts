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

export function getAuthKey() {
  return ['auth'] as const
}

export function getCobrandKey() {
  return ['cobrand'] as const
}

export function getConfigsKey() {
  return ['configs'] as const
}

export function getDataExtractsKey() {
  return ['dataExtracts'] as const
}

export function getDerivedKey() {
  return ['derived'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getHoldingsKey() {
  return ['holdings'] as const
}

export function getProviderAccountsKey() {
  return ['providerAccounts'] as const
}

export function getProvidersKey() {
  return ['providers'] as const
}

export function getStatementsKey() {
  return ['statements'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getVerificationKey() {
  return ['verification'] as const
}

export function getVerifyAccountKey() {
  return ['verifyAccount'] as const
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

export function getPostAccountsEvaluateAddressMutationKey() {
  return ['accounts', '/accounts/evaluateAddress', 'POST'] as const
}

export function getPostAccountsEvaluateAddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.evaluateAddress.post>[0]
      options?: Parameters<typeof client.accounts.evaluateAddress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsEvaluateAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.evaluateAddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountsEvaluateAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.evaluateAddress.post>[0]
            options?: Parameters<typeof client.accounts.evaluateAddress.post>[1]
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
    const mutationDefaults = getPostAccountsEvaluateAddressMutationOptions<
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

export function getAccountsHistoricalBalancesQueryKey(
  options?: Parameters<typeof client.accounts.historicalBalances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/historicalBalances', keyArgs] as const
}

export function getAccountsHistoricalBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.accounts.historicalBalances.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsHistoricalBalancesQueryKey>
  >({
    queryKey: getAccountsHistoricalBalancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.historicalBalances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsHistoricalBalances<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsHistoricalBalancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.historicalBalances.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsHistoricalBalancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAccountsAccountIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}', params, keyArgs] as const
}

export function getAccountsAccountIdQueryOptions<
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
    ReturnType<typeof getAccountsAccountIdQueryKey>
  >({
    queryKey: getAccountsAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountId<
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
          ReturnType<typeof getAccountsAccountIdQueryKey>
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
    return { ...getAccountsAccountIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{accountId}', 'PUT'] as const
}

export function getPutAccountsAccountIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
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
    const mutationDefaults = getPutAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{accountId}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdMutationOptions<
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
    mutationKey: getDeleteAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountsAccountId<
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
    const mutationDefaults = getDeleteAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAuthApiKeyQueryKey() {
  return ['auth', '/auth/apiKey'] as const
}

export function getAuthApiKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.apiKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthApiKeyQueryKey>
  >({
    queryKey: getAuthApiKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.apiKey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthApiKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.apiKey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthApiKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAuthApiKeyMutationKey() {
  return ['auth', '/auth/apiKey', 'POST'] as const
}

export function getPostAuthApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.apiKey.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.apiKey.post>[0]
      options?: Parameters<typeof client.auth.apiKey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.apiKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.apiKey.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.apiKey.post>[0]
            options?: Parameters<typeof client.auth.apiKey.post>[1]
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
    const mutationDefaults = getPostAuthApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAuthApiKeyKeyMutationKey() {
  return ['auth', '/auth/apiKey/{key}', 'DELETE'] as const
}

export function getDeleteAuthApiKeyKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.apiKey>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthApiKeyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.apiKey(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAuthApiKeyKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.apiKey>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[1]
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
    const mutationDefaults = getDeleteAuthApiKeyKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'POST'] as const
}

export function getPostAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.token.post>[0]
      options?: Parameters<typeof client.auth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.token.post>[0]
            options?: Parameters<typeof client.auth.token.post>[1]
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
    const mutationDefaults = getPostAuthTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'DELETE'] as const
}

export function getDeleteAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.token.delete>[0]
      options?: Parameters<typeof client.auth.token.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.token.delete>[0]
            options?: Parameters<typeof client.auth.token.delete>[1]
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
    const mutationDefaults = getDeleteAuthTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCobrandConfigNotificationsEventsQueryKey(
  options?: Parameters<typeof client.cobrand.config.notifications.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cobrand', '/cobrand/config/notifications/events', keyArgs] as const
}

export function getCobrandConfigNotificationsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.cobrand.config.notifications.events.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCobrandConfigNotificationsEventsQueryKey>
  >({
    queryKey: getCobrandConfigNotificationsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cobrand.config.notifications.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCobrandConfigNotificationsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCobrandConfigNotificationsEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cobrand.config.notifications.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCobrandConfigNotificationsEventsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutCobrandConfigNotificationsEventsEventNameMutationKey() {
  return ['cobrand', '/cobrand/config/notifications/events/{eventName}', 'PUT'] as const
}

export function getPutCobrandConfigNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cobrand.config.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['put']>[0]
      options?: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCobrandConfigNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cobrand.config.notifications
        .events(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCobrandConfigNotificationsEventsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cobrand.config.notifications.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.cobrand.config.notifications.events>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.cobrand.config.notifications.events>['put']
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
    const mutationDefaults = getPutCobrandConfigNotificationsEventsEventNameMutationOptions<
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

export function getPostCobrandConfigNotificationsEventsEventNameMutationKey() {
  return ['cobrand', '/cobrand/config/notifications/events/{eventName}', 'POST'] as const
}

export function getPostCobrandConfigNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cobrand.config.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['post']>[0]
      options?: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCobrandConfigNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cobrand.config.notifications
        .events(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCobrandConfigNotificationsEventsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cobrand.config.notifications.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.cobrand.config.notifications.events>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.cobrand.config.notifications.events>['post']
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
    const mutationDefaults = getPostCobrandConfigNotificationsEventsEventNameMutationOptions<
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

export function getDeleteCobrandConfigNotificationsEventsEventNameMutationKey() {
  return ['cobrand', '/cobrand/config/notifications/events/{eventName}', 'DELETE'] as const
}

export function getDeleteCobrandConfigNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cobrand.config.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.cobrand.config.notifications.events>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCobrandConfigNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cobrand.config.notifications
        .events(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCobrandConfigNotificationsEventsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cobrand.config.notifications.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.cobrand.config.notifications.events>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.cobrand.config.notifications.events>['delete']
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
    const mutationDefaults = getDeleteCobrandConfigNotificationsEventsEventNameMutationOptions<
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

export function getPostCobrandLoginMutationKey() {
  return ['cobrand', '/cobrand/login', 'POST'] as const
}

export function getPostCobrandLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cobrand.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cobrand.login.post>[0]
      options?: Parameters<typeof client.cobrand.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCobrandLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cobrand.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCobrandLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cobrand.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cobrand.login.post>[0]
            options?: Parameters<typeof client.cobrand.login.post>[1]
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
    const mutationDefaults = getPostCobrandLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCobrandLogoutMutationKey() {
  return ['cobrand', '/cobrand/logout', 'POST'] as const
}

export function getPostCobrandLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cobrand.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.cobrand.logout.post>[0]
      options?: Parameters<typeof client.cobrand.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCobrandLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cobrand.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCobrandLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cobrand.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.cobrand.logout.post>[0]
            options?: Parameters<typeof client.cobrand.logout.post>[1]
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
    const mutationDefaults = getPostCobrandLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCobrandPublicKeyQueryKey() {
  return ['cobrand', '/cobrand/publicKey'] as const
}

export function getCobrandPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cobrand.publicKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>['error'], null>,
>(options?: Parameters<typeof client.cobrand.publicKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCobrandPublicKeyQueryKey>
  >({
    queryKey: getCobrandPublicKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cobrand.publicKey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCobrandPublicKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.cobrand.publicKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.cobrand.publicKey.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCobrandPublicKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cobrand.publicKey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCobrandPublicKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConfigsNotificationsEventsQueryKey(
  options?: Parameters<typeof client.configs.notifications.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['configs', '/configs/notifications/events', keyArgs] as const
}

export function getConfigsNotificationsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.configs.notifications.events.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfigsNotificationsEventsQueryKey>
  >({
    queryKey: getConfigsNotificationsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.configs.notifications.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfigsNotificationsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConfigsNotificationsEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configs.notifications.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigsNotificationsEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutConfigsNotificationsEventsEventNameMutationKey() {
  return ['configs', '/configs/notifications/events/{eventName}', 'PUT'] as const
}

export function getPutConfigsNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.configs.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[0]
      options?: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConfigsNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configs.notifications.events(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutConfigsNotificationsEventsEventName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.configs.notifications.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[0]
            options?: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[1]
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
    const mutationDefaults = getPutConfigsNotificationsEventsEventNameMutationOptions<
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

export function getPostConfigsNotificationsEventsEventNameMutationKey() {
  return ['configs', '/configs/notifications/events/{eventName}', 'POST'] as const
}

export function getPostConfigsNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.configs.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[0]
      options?: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfigsNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configs.notifications.events(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConfigsNotificationsEventsEventName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.configs.notifications.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[0]
            options?: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[1]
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
    const mutationDefaults = getPostConfigsNotificationsEventsEventNameMutationOptions<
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

export function getDeleteConfigsNotificationsEventsEventNameMutationKey() {
  return ['configs', '/configs/notifications/events/{eventName}', 'DELETE'] as const
}

export function getDeleteConfigsNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.configs.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConfigsNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configs.notifications
        .events(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteConfigsNotificationsEventsEventName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.configs.notifications.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.configs.notifications.events>['delete']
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
    const mutationDefaults = getDeleteConfigsNotificationsEventsEventNameMutationOptions<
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

export function getConfigsPublicKeyQueryKey() {
  return ['configs', '/configs/publicKey'] as const
}

export function getConfigsPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.configs.publicKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configs.publicKey.get>>['error'], null>,
>(options?: Parameters<typeof client.configs.publicKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.configs.publicKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigsPublicKeyQueryKey>
  >({
    queryKey: getConfigsPublicKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.configs.publicKey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfigsPublicKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.configs.publicKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configs.publicKey.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.configs.publicKey.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConfigsPublicKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configs.publicKey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigsPublicKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDataExtractsEventsQueryKey(
  options: Parameters<typeof client.dataExtracts.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataExtracts', '/dataExtracts/events', keyArgs] as const
}

export function getDataExtractsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataExtracts.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.events.get>>['error'], null>,
>(options: Parameters<typeof client.dataExtracts.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dataExtracts.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataExtractsEventsQueryKey>
  >({
    queryKey: getDataExtractsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataExtracts.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDataExtractsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataExtracts.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.events.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.dataExtracts.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataExtractsEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dataExtracts.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDataExtractsEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDataExtractsUserDataQueryKey(
  options: Parameters<typeof client.dataExtracts.userData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataExtracts', '/dataExtracts/userData', keyArgs] as const
}

export function getDataExtractsUserDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataExtracts.userData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>['error'], null>,
>(options: Parameters<typeof client.dataExtracts.userData.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataExtractsUserDataQueryKey>
  >({
    queryKey: getDataExtractsUserDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataExtracts.userData.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDataExtractsUserData<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataExtracts.userData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.dataExtracts.userData.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataExtractsUserDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dataExtracts.userData.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDataExtractsUserDataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDerivedHoldingSummaryQueryKey(
  options?: Parameters<typeof client.derived.holdingSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['derived', '/derived/holdingSummary', keyArgs] as const
}

export function getDerivedHoldingSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.derived.holdingSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>['error'], null>,
>(options?: Parameters<typeof client.derived.holdingSummary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDerivedHoldingSummaryQueryKey>
  >({
    queryKey: getDerivedHoldingSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.derived.holdingSummary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDerivedHoldingSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.derived.holdingSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.derived.holdingSummary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDerivedHoldingSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.derived.holdingSummary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDerivedHoldingSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDerivedNetworthQueryKey(
  options?: Parameters<typeof client.derived.networth.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['derived', '/derived/networth', keyArgs] as const
}

export function getDerivedNetworthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.derived.networth.get>>['error'], null>,
>(options?: Parameters<typeof client.derived.networth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDerivedNetworthQueryKey>
  >({
    queryKey: getDerivedNetworthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.derived.networth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDerivedNetworth<
  TData = Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.derived.networth.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDerivedNetworthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.derived.networth.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDerivedNetworthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDerivedTransactionSummaryQueryKey(
  options: Parameters<typeof client.derived.transactionSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['derived', '/derived/transactionSummary', keyArgs] as const
}

export function getDerivedTransactionSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.derived.transactionSummary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDerivedTransactionSummaryQueryKey>
  >({
    queryKey: getDerivedTransactionSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.derived.transactionSummary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDerivedTransactionSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDerivedTransactionSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.derived.transactionSummary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDerivedTransactionSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDocumentsQueryKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function getDocumentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: Parameters<typeof client.documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsQueryKey>
  >({
    queryKey: getDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDocumentsDocumentIdQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{documentId}', params] as const
}

export function getDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdQueryKey>
  >({
    queryKey: getDocumentsDocumentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsDocumentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocumentsDocumentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteDocumentsDocumentIdMutationKey() {
  return ['documents', '/documents/{documentId}', 'DELETE'] as const
}

export function getDeleteDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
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
    const mutationDefaults = getDeleteDocumentsDocumentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHoldingsQueryKey(options?: Parameters<typeof client.holdings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['holdings', '/holdings', keyArgs] as const
}

export function getHoldingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.get>>['error'], null>,
>(options?: Parameters<typeof client.holdings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHoldingsQueryKey>
  >({
    queryKey: getHoldingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.holdings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHoldings<
  TData = Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHoldingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHoldingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHoldingsAssetClassificationListQueryKey() {
  return ['holdings', '/holdings/assetClassificationList'] as const
}

export function getHoldingsAssetClassificationListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.holdings.assetClassificationList.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHoldingsAssetClassificationListQueryKey>
  >({
    queryKey: getHoldingsAssetClassificationListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.holdings.assetClassificationList.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHoldingsAssetClassificationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHoldingsAssetClassificationListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.assetClassificationList.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHoldingsAssetClassificationListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHoldingsHoldingTypeListQueryKey() {
  return ['holdings', '/holdings/holdingTypeList'] as const
}

export function getHoldingsHoldingTypeListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>['error'], null>,
>(options?: Parameters<typeof client.holdings.holdingTypeList.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHoldingsHoldingTypeListQueryKey>
  >({
    queryKey: getHoldingsHoldingTypeListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.holdings.holdingTypeList.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHoldingsHoldingTypeList<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHoldingsHoldingTypeListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.holdingTypeList.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHoldingsHoldingTypeListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHoldingsSecuritiesQueryKey(
  options?: Parameters<typeof client.holdings.securities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['holdings', '/holdings/securities', keyArgs] as const
}

export function getHoldingsSecuritiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.securities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.securities.get>>['error'], null>,
>(options?: Parameters<typeof client.holdings.securities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.holdings.securities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHoldingsSecuritiesQueryKey>
  >({
    queryKey: getHoldingsSecuritiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.holdings.securities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHoldingsSecurities<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.securities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.securities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.holdings.securities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHoldingsSecuritiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.securities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHoldingsSecuritiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProviderAccountsQueryKey(
  options?: Parameters<typeof client.providerAccounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providerAccounts', '/providerAccounts', keyArgs] as const
}

export function getProviderAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.get>>['error'], null>,
>(options?: Parameters<typeof client.providerAccounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProviderAccountsQueryKey>
  >({
    queryKey: getProviderAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providerAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProviderAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProviderAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providerAccounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProviderAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutProviderAccountsMutationKey() {
  return ['providerAccounts', '/providerAccounts', 'PUT'] as const
}

export function getPutProviderAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.providerAccounts.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.providerAccounts.put>[0]
      options: Parameters<typeof client.providerAccounts.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProviderAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.providerAccounts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProviderAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.providerAccounts.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.providerAccounts.put>[0]
            options: Parameters<typeof client.providerAccounts.put>[1]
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
    const mutationDefaults = getPutProviderAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProviderAccountsProfileQueryKey(
  options?: Parameters<typeof client.providerAccounts.profile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providerAccounts', '/providerAccounts/profile', keyArgs] as const
}

export function getProviderAccountsProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.providerAccounts.profile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProviderAccountsProfileQueryKey>
  >({
    queryKey: getProviderAccountsProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providerAccounts.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProviderAccountsProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProviderAccountsProfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providerAccounts.profile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProviderAccountsProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProviderAccountsProviderAccountIdQueryKey(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: Parameters<ReturnType<typeof client.providerAccounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providerAccounts', '/providerAccounts/{providerAccountId}', params, keyArgs] as const
}

export function getProviderAccountsProviderAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: Parameters<ReturnType<typeof client.providerAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProviderAccountsProviderAccountIdQueryKey>
  >({
    queryKey: getProviderAccountsProviderAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providerAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProviderAccountsProviderAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.providerAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProviderAccountsProviderAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providerAccounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProviderAccountsProviderAccountIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteProviderAccountsProviderAccountIdMutationKey() {
  return ['providerAccounts', '/providerAccounts/{providerAccountId}', 'DELETE'] as const
}

export function getDeleteProviderAccountsProviderAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.providerAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProviderAccountsProviderAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.providerAccounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProviderAccountsProviderAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.providerAccounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[1]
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
    const mutationDefaults = getDeleteProviderAccountsProviderAccountIdMutationOptions<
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

export function getPutProviderAccountsProviderAccountIdPreferencesMutationKey() {
  return ['providerAccounts', '/providerAccounts/{providerAccountId}/preferences', 'PUT'] as const
}

export function getPutProviderAccountsProviderAccountIdPreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.providerAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[0]
      options?: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProviderAccountsProviderAccountIdPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.providerAccounts(params).preferences.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProviderAccountsProviderAccountIdPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.providerAccounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.providerAccounts>['preferences']['put']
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
    const mutationDefaults = getPutProviderAccountsProviderAccountIdPreferencesMutationOptions<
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

export function getProvidersQueryKey(options?: Parameters<typeof client.providers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers', keyArgs] as const
}

export function getProvidersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersQueryKey>
  >({
    queryKey: getProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProviders<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProvidersCountQueryKey(
  options?: Parameters<typeof client.providers.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/count', keyArgs] as const
}

export function getProvidersCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.count.get>>['error'], null>,
>(options?: Parameters<typeof client.providers.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersCountQueryKey>
  >({
    queryKey: getProvidersCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProvidersCount<
  TData = Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProvidersCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProvidersCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProvidersProviderIdQueryKey(params: Parameters<typeof client.providers>[0]) {
  return ['providers', '/providers/{providerId}', params] as const
}

export function getProvidersProviderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderIdQueryKey>
  >({
    queryKey: getProvidersProviderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProvidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProvidersProviderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProvidersProviderIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStatementsQueryKey(options?: Parameters<typeof client.statements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statements', '/statements', keyArgs] as const
}

export function getStatementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(options?: Parameters<typeof client.statements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatementsQueryKey>
  >({
    queryKey: getStatementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatements<
  TData = Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatementsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTransactionsQueryKey(options?: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function getTransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsQueryKey>
  >({
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTransactionsCategoriesQueryKey() {
  return ['transactions', '/transactions/categories'] as const
}

export function getTransactionsCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.transactions.categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsCategoriesQueryKey>
  >({
    queryKey: getTransactionsCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTransactionsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionsCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTransactionsCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutTransactionsCategoriesMutationKey() {
  return ['transactions', '/transactions/categories', 'PUT'] as const
}

export function getPutTransactionsCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.categories.put>[0]
      options?: Parameters<typeof client.transactions.categories.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransactionsCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTransactionsCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.categories.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.categories.put>[0]
            options?: Parameters<typeof client.transactions.categories.put>[1]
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
    const mutationDefaults = getPutTransactionsCategoriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransactionsCategoriesMutationKey() {
  return ['transactions', '/transactions/categories', 'POST'] as const
}

export function getPostTransactionsCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.categories.post>[0]
      options?: Parameters<typeof client.transactions.categories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionsCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.categories.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.categories.post>[0]
            options?: Parameters<typeof client.transactions.categories.post>[1]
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
    const mutationDefaults = getPostTransactionsCategoriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTransactionsCategoriesRulesQueryKey() {
  return ['transactions', '/transactions/categories/rules'] as const
}

export function getTransactionsCategoriesRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.transactions.categories.rules.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsCategoriesRulesQueryKey>
  >({
    queryKey: getTransactionsCategoriesRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.categories.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTransactionsCategoriesRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionsCategoriesRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.categories.rules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTransactionsCategoriesRulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTransactionsCategoriesRulesMutationKey() {
  return ['transactions', '/transactions/categories/rules', 'POST'] as const
}

export function getPostTransactionsCategoriesRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.rules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.transactions.categories.rules.post>[0]
      options?: Parameters<typeof client.transactions.categories.rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsCategoriesRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionsCategoriesRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.categories.rules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.transactions.categories.rules.post>[0]
            options?: Parameters<typeof client.transactions.categories.rules.post>[1]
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
    const mutationDefaults = getPostTransactionsCategoriesRulesMutationOptions<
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

export function getPutTransactionsCategoriesRulesRuleIdMutationKey() {
  return ['transactions', '/transactions/categories/rules/{ruleId}', 'PUT'] as const
}

export function getPutTransactionsCategoriesRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions.categories.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransactionsCategoriesRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories.rules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTransactionsCategoriesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transactions.categories.rules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[1]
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
    const mutationDefaults = getPutTransactionsCategoriesRulesRuleIdMutationOptions<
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

export function getPostTransactionsCategoriesRulesRuleIdMutationKey() {
  return ['transactions', '/transactions/categories/rules/{ruleId}', 'POST'] as const
}

export function getPostTransactionsCategoriesRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions.categories.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[0]
      options: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsCategoriesRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories.rules(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionsCategoriesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transactions.categories.rules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[0]
            options: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[1]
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
    const mutationDefaults = getPostTransactionsCategoriesRulesRuleIdMutationOptions<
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

export function getDeleteTransactionsCategoriesRulesRuleIdMutationKey() {
  return ['transactions', '/transactions/categories/rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteTransactionsCategoriesRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions.categories.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransactionsCategoriesRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories
        .rules(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTransactionsCategoriesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transactions.categories.rules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.transactions.categories.rules>['delete']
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
    const mutationDefaults = getDeleteTransactionsCategoriesRulesRuleIdMutationOptions<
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

export function getTransactionsCategoriesTxnRulesQueryKey() {
  return ['transactions', '/transactions/categories/txnRules'] as const
}

export function getTransactionsCategoriesTxnRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.transactions.categories.txnRules.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsCategoriesTxnRulesQueryKey>
  >({
    queryKey: getTransactionsCategoriesTxnRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.categories.txnRules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTransactionsCategoriesTxnRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionsCategoriesTxnRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.categories.txnRules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTransactionsCategoriesTxnRulesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteTransactionsCategoriesCategoryIdMutationKey() {
  return ['transactions', '/transactions/categories/{categoryId}', 'DELETE'] as const
}

export function getDeleteTransactionsCategoriesCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransactionsCategoriesCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTransactionsCategoriesCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transactions.categories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[1]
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
    const mutationDefaults = getDeleteTransactionsCategoriesCategoryIdMutationOptions<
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

export function getTransactionsCountQueryKey(
  options?: Parameters<typeof client.transactions.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions/count', keyArgs] as const
}

export function getTransactionsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.count.get>>['error'], null>,
>(options?: Parameters<typeof client.transactions.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsCountQueryKey>
  >({
    queryKey: getTransactionsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTransactionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTransactionsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutTransactionsTransactionIdMutationKey() {
  return ['transactions', '/transactions/{transactionId}', 'PUT'] as const
}

export function getPutTransactionsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransactionsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transactions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.transactions>['put']>[1]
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
    const mutationDefaults = getPutTransactionsTransactionIdMutationOptions<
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

export function getPutUserMutationKey() {
  return ['user', '/user', 'PUT'] as const
}

export function getPutUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.put>[0]
      options?: Parameters<typeof client.user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.put>[0]
            options?: Parameters<typeof client.user.put>[1]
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
    const mutationDefaults = getPutUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserAccessTokensQueryKey(
  options: Parameters<typeof client.user.accessTokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/accessTokens', keyArgs] as const
}

export function getUserAccessTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.accessTokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.accessTokens.get>>['error'], null>,
>(options: Parameters<typeof client.user.accessTokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.accessTokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccessTokensQueryKey>
  >({
    queryKey: getUserAccessTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.accessTokens.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserAccessTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.accessTokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.accessTokens.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.accessTokens.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserAccessTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.accessTokens.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUserAccessTokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserLogoutMutationKey() {
  return ['user', '/user/logout', 'POST'] as const
}

export function getPostUserLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.logout.post>[0]
      options?: Parameters<typeof client.user.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.user.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.user.logout.post>[0]
            options?: Parameters<typeof client.user.logout.post>[1]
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
    const mutationDefaults = getPostUserLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserRegisterMutationKey() {
  return ['user', '/user/register', 'POST'] as const
}

export function getPostUserRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.register.post>[0]
      options?: Parameters<typeof client.user.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.user.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.register.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.register.post>[0]
            options?: Parameters<typeof client.user.register.post>[1]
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
    const mutationDefaults = getPostUserRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserSamlLoginMutationKey() {
  return ['user', '/user/samlLogin', 'POST'] as const
}

export function getPostUserSamlLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.samlLogin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.samlLogin.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.samlLogin.post>[0]
      options: Parameters<typeof client.user.samlLogin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserSamlLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.samlLogin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserSamlLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.user.samlLogin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.samlLogin.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.user.samlLogin.post>[0]
            options: Parameters<typeof client.user.samlLogin.post>[1]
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
    const mutationDefaults = getPostUserSamlLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserUnregisterMutationKey() {
  return ['user', '/user/unregister', 'DELETE'] as const
}

export function getDeleteUserUnregisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.unregister.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.unregister.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.unregister.delete>[0]
      options?: Parameters<typeof client.user.unregister.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserUnregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.unregister.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserUnregister<
  TError = Exclude<Awaited<ReturnType<typeof client.user.unregister.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.unregister.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.user.unregister.delete>[0]
            options?: Parameters<typeof client.user.unregister.delete>[1]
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
    const mutationDefaults = getDeleteUserUnregisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVerificationQueryKey(options?: Parameters<typeof client.verification.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verification', '/verification', keyArgs] as const
}

export function getVerificationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verification.get>>['error'], null>,
>(options?: Parameters<typeof client.verification.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVerificationQueryKey>
  >({
    queryKey: getVerificationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verification.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVerification<
  TData = Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verification.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVerificationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verification.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVerificationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutVerificationMutationKey() {
  return ['verification', '/verification', 'PUT'] as const
}

export function getPutVerificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verification.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verification.put>[0]
      options?: Parameters<typeof client.verification.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verification.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.verification.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.verification.put>[0]
            options?: Parameters<typeof client.verification.put>[1]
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
    const mutationDefaults = getPutVerificationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVerificationMutationKey() {
  return ['verification', '/verification', 'POST'] as const
}

export function getPostVerificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verification.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verification.post>[0]
      options?: Parameters<typeof client.verification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.verification.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.verification.post>[0]
            options?: Parameters<typeof client.verification.post>[1]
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
    const mutationDefaults = getPostVerificationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVerifyAccountProviderAccountIdMutationKey() {
  return ['verifyAccount', '/verifyAccount/{providerAccountId}', 'POST'] as const
}

export function getPostVerifyAccountProviderAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.verifyAccount>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.verifyAccount>['post']>[0]
      options?: Parameters<ReturnType<typeof client.verifyAccount>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifyAccountProviderAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifyAccount(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVerifyAccountProviderAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.verifyAccount>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.verifyAccount>['post']>[0]
            options?: Parameters<ReturnType<typeof client.verifyAccount>['post']>[1]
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
    const mutationDefaults = getPostVerifyAccountProviderAccountIdMutationOptions<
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
