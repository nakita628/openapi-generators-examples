import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountHoldersKey() {
  return ['accountHolders'] as const
}

export function getBalanceAccountsKey() {
  return ['balanceAccounts'] as const
}

export function getBalancePlatformsKey() {
  return ['balancePlatforms'] as const
}

export function getCardordersKey() {
  return ['cardorders'] as const
}

export function getGrantAccountsKey() {
  return ['grantAccounts'] as const
}

export function getGrantOffersKey() {
  return ['grantOffers'] as const
}

export function getMandatesKey() {
  return ['mandates'] as const
}

export function getNetworkTokensKey() {
  return ['networkTokens'] as const
}

export function getPaymentInstrumentGroupsKey() {
  return ['paymentInstrumentGroups'] as const
}

export function getPaymentInstrumentsKey() {
  return ['paymentInstruments'] as const
}

export function getPinsKey() {
  return ['pins'] as const
}

export function getPublicKeyKey() {
  return ['publicKey'] as const
}

export function getRegisteredDevicesKey() {
  return ['registeredDevices'] as const
}

export function getScaAssociationsKey() {
  return ['scaAssociations'] as const
}

export function getScaDevicesKey() {
  return ['scaDevices'] as const
}

export function getTransactionRulesKey() {
  return ['transactionRules'] as const
}

export function getTransferRoutesKey() {
  return ['transferRoutes'] as const
}

export function getValidateBankAccountIdentificationKey() {
  return ['validateBankAccountIdentification'] as const
}

export function getPostAccountHoldersMutationKey() {
  return ['accountHolders', '/accountHolders', 'POST'] as const
}

export function getPostAccountHoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accountHolders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accountHolders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accountHolders.post>[0]
      options?: Parameters<typeof client.accountHolders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountHoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accountHolders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountHolders<
  TError = Exclude<Awaited<ReturnType<typeof client.accountHolders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accountHolders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accountHolders.post>[0]
            options?: Parameters<typeof client.accountHolders.post>[1]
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
    const mutationDefaults = getPostAccountHoldersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountHoldersIdQueryKey(params: Parameters<typeof client.accountHolders>[0]) {
  return ['accountHolders', '/accountHolders/{id}', params] as const
}

export function getAccountHoldersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options?: Parameters<ReturnType<typeof client.accountHolders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountHoldersIdQueryKey>
  >({
    queryKey: getAccountHoldersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accountHolders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountHoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accountHolders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountHoldersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accountHolders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountHoldersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchAccountHoldersIdMutationKey() {
  return ['accountHolders', '/accountHolders/{id}', 'PATCH'] as const
}

export function getPatchAccountHoldersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accountHolders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accountHolders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accountHolders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accountHolders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountHoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accountHolders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccountHoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accountHolders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accountHolders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accountHolders>['patch']>[1]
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
    const mutationDefaults = getPatchAccountHoldersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountHoldersIdBalanceAccountsQueryKey(
  params: Parameters<typeof client.accountHolders>[0],
  options?: Parameters<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accountHolders', '/accountHolders/{id}/balanceAccounts', params, keyArgs] as const
}

export function getAccountHoldersIdBalanceAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options?: Parameters<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountHoldersIdBalanceAccountsQueryKey>
  >({
    queryKey: getAccountHoldersIdBalanceAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accountHolders(params)
        .balanceAccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountHoldersIdBalanceAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accountHolders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountHoldersIdBalanceAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountHoldersIdBalanceAccountsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountHoldersIdTaxFormsQueryKey(
  params: Parameters<typeof client.accountHolders>[0],
  options: Parameters<ReturnType<typeof client.accountHolders>['taxForms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accountHolders', '/accountHolders/{id}/taxForms', params, keyArgs] as const
}

export function getAccountHoldersIdTaxFormsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options: Parameters<ReturnType<typeof client.accountHolders>['taxForms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountHoldersIdTaxFormsQueryKey>
  >({
    queryKey: getAccountHoldersIdTaxFormsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accountHolders(params)
        .taxForms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountHoldersIdTaxForms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accountHolders>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountHoldersIdTaxFormsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accountHolders>['taxForms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountHoldersIdTaxFormsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountHoldersIdTransactionRulesQueryKey(
  params: Parameters<typeof client.accountHolders>[0],
) {
  return ['accountHolders', '/accountHolders/{id}/transactionRules', params] as const
}

export function getAccountHoldersIdTransactionRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options?: Parameters<ReturnType<typeof client.accountHolders>['transactionRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountHoldersIdTransactionRulesQueryKey>
  >({
    queryKey: getAccountHoldersIdTransactionRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accountHolders(params)
        .transactionRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountHoldersIdTransactionRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accountHolders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountHoldersIdTransactionRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accountHolders>['transactionRules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountHoldersIdTransactionRulesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostBalanceAccountsMutationKey() {
  return ['balanceAccounts', '/balanceAccounts', 'POST'] as const
}

export function getPostBalanceAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceAccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.balanceAccounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.balanceAccounts.post>[0]
      options?: Parameters<typeof client.balanceAccounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBalanceAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.balanceAccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBalanceAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceAccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.balanceAccounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.balanceAccounts.post>[0]
            options?: Parameters<typeof client.balanceAccounts.post>[1]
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
    const mutationDefaults = getPostBalanceAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBalanceAccountsBalanceAccountIdSweepsQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balanceAccounts', '/balanceAccounts/{balanceAccountId}/sweeps', params, keyArgs] as const
}

export function getBalanceAccountsBalanceAccountIdSweepsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsBalanceAccountIdSweepsQueryKey>
  >({
    queryKey: getBalanceAccountsBalanceAccountIdSweepsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .sweeps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsBalanceAccountIdSweeps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsBalanceAccountIdSweepsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsBalanceAccountIdSweepsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostBalanceAccountsBalanceAccountIdSweepsMutationKey() {
  return ['balanceAccounts', '/balanceAccounts/{balanceAccountId}/sweeps', 'POST'] as const
}

export function getPostBalanceAccountsBalanceAccountIdSweepsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.balanceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>[0]
      options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBalanceAccountsBalanceAccountIdSweepsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.balanceAccounts(params).sweeps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBalanceAccountsBalanceAccountIdSweeps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>[0]
            options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>[1]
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
    const mutationDefaults = getPostBalanceAccountsBalanceAccountIdSweepsMutationOptions<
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

export function getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
) {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}',
    params,
    params2,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryKey>
  >({
    queryKey: getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .sweeps(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsBalanceAccountIdSweepsSweepId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteBalanceAccountsBalanceAccountIdSweepsSweepIdMutationKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}',
    'DELETE',
  ] as const
}

export function getDeleteBalanceAccountsBalanceAccountIdSweepsSweepIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBalanceAccountsBalanceAccountIdSweepsSweepIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .sweeps(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBalanceAccountsBalanceAccountIdSweepsSweepId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']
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
    const mutationDefaults = getDeleteBalanceAccountsBalanceAccountIdSweepsSweepIdMutationOptions<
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

export function getPatchBalanceAccountsBalanceAccountIdSweepsSweepIdMutationKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}',
    'PATCH',
  ] as const
}

export function getPatchBalanceAccountsBalanceAccountIdSweepsSweepIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBalanceAccountsBalanceAccountIdSweepsSweepIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .sweeps(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBalanceAccountsBalanceAccountIdSweepsSweepId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']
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
    const mutationDefaults = getPatchBalanceAccountsBalanceAccountIdSweepsSweepIdMutationOptions<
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

export function getBalanceAccountsIdQueryKey(params: Parameters<typeof client.balanceAccounts>[0]) {
  return ['balanceAccounts', '/balanceAccounts/{id}', params] as const
}

export function getBalanceAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsIdQueryKey>
  >({
    queryKey: getBalanceAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBalanceAccountsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchBalanceAccountsIdMutationKey() {
  return ['balanceAccounts', '/balanceAccounts/{id}', 'PATCH'] as const
}

export function getPatchBalanceAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.balanceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.balanceAccounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.balanceAccounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBalanceAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.balanceAccounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBalanceAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.balanceAccounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.balanceAccounts>['patch']>[1]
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
    const mutationDefaults = getPatchBalanceAccountsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBalanceAccountsIdPaymentInstrumentsQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balanceAccounts', '/balanceAccounts/{id}/paymentInstruments', params, keyArgs] as const
}

export function getBalanceAccountsIdPaymentInstrumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsIdPaymentInstrumentsQueryKey>
  >({
    queryKey: getBalanceAccountsIdPaymentInstrumentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .paymentInstruments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsIdPaymentInstruments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsIdPaymentInstrumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsIdPaymentInstrumentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBalanceAccountsIdTransactionRulesQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
) {
  return ['balanceAccounts', '/balanceAccounts/{id}/transactionRules', params] as const
}

export function getBalanceAccountsIdTransactionRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsIdTransactionRulesQueryKey>
  >({
    queryKey: getBalanceAccountsIdTransactionRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .transactionRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsIdTransactionRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsIdTransactionRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsIdTransactionRulesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBalancePlatformsIdQueryKey(
  params: Parameters<typeof client.balancePlatforms>[0],
) {
  return ['balancePlatforms', '/balancePlatforms/{id}', params] as const
}

export function getBalancePlatformsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalancePlatformsIdQueryKey>
  >({
    queryKey: getBalancePlatformsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalancePlatformsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalancePlatformsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalancePlatformsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBalancePlatformsIdAccountHoldersQueryKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balancePlatforms', '/balancePlatforms/{id}/accountHolders', params, keyArgs] as const
}

export function getBalancePlatformsIdAccountHoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalancePlatformsIdAccountHoldersQueryKey>
  >({
    queryKey: getBalancePlatformsIdAccountHoldersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .accountHolders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalancePlatformsIdAccountHolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalancePlatformsIdAccountHoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalancePlatformsIdAccountHoldersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBalancePlatformsIdTransactionRulesQueryKey(
  params: Parameters<typeof client.balancePlatforms>[0],
) {
  return ['balancePlatforms', '/balancePlatforms/{id}/transactionRules', params] as const
}

export function getBalancePlatformsIdTransactionRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalancePlatformsIdTransactionRulesQueryKey>
  >({
    queryKey: getBalancePlatformsIdTransactionRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .transactionRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalancePlatformsIdTransactionRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalancePlatformsIdTransactionRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalancePlatformsIdTransactionRulesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCardordersQueryKey(options?: Parameters<typeof client.cardorders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cardorders', '/cardorders', keyArgs] as const
}

export function getCardordersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cardorders.get>>['error'], null>,
>(options?: Parameters<typeof client.cardorders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardordersQueryKey>
  >({
    queryKey: getCardordersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cardorders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCardorders<
  TData = Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cardorders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCardordersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cardorders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardordersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCardordersIdItemsQueryKey(
  params: Parameters<typeof client.cardorders>[0],
  options?: Parameters<ReturnType<typeof client.cardorders>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cardorders', '/cardorders/{id}/items', params, keyArgs] as const
}

export function getCardordersIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cardorders>[0],
  options?: Parameters<ReturnType<typeof client.cardorders>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardordersIdItemsQueryKey>
  >({
    queryKey: getCardordersIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cardorders(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCardordersIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cardorders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCardordersIdItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cardorders>['items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardordersIdItemsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGrantAccountsIdQueryKey(params: Parameters<typeof client.grantAccounts>[0]) {
  return ['grantAccounts', '/grantAccounts/{id}', params] as const
}

export function getGrantAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantAccounts>[0],
  options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrantAccountsIdQueryKey>
  >({
    queryKey: getGrantAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grantAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGrantAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.grantAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGrantAccountsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGrantAccountsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGrantOffersQueryKey(options: Parameters<typeof client.grantOffers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['grantOffers', '/grantOffers', keyArgs] as const
}

export function getGrantOffersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(options: Parameters<typeof client.grantOffers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrantOffersQueryKey>
  >({
    queryKey: getGrantOffersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.grantOffers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGrantOffers<
  TData = Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGrantOffersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.grantOffers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGrantOffersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGrantOffersGrantOfferIdQueryKey(
  params: Parameters<typeof client.grantOffers>[0],
) {
  return ['grantOffers', '/grantOffers/{grantOfferId}', params] as const
}

export function getGrantOffersGrantOfferIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantOffers>[0],
  options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrantOffersGrantOfferIdQueryKey>
  >({
    queryKey: getGrantOffersGrantOfferIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grantOffers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGrantOffersGrantOfferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.grantOffers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGrantOffersGrantOfferIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGrantOffersGrantOfferIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNetworkTokensNetworkTokenIdQueryKey(
  params: Parameters<typeof client.networkTokens>[0],
) {
  return ['networkTokens', '/networkTokens/{networkTokenId}', params] as const
}

export function getNetworkTokensNetworkTokenIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networkTokens>[0],
  options?: Parameters<ReturnType<typeof client.networkTokens>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkTokensNetworkTokenIdQueryKey>
  >({
    queryKey: getNetworkTokensNetworkTokenIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networkTokens(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNetworkTokensNetworkTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.networkTokens>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNetworkTokensNetworkTokenIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networkTokens>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNetworkTokensNetworkTokenIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchNetworkTokensNetworkTokenIdMutationKey() {
  return ['networkTokens', '/networkTokens/{networkTokenId}', 'PATCH'] as const
}

export function getPatchNetworkTokensNetworkTokenIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networkTokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networkTokens>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networkTokens>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.networkTokens>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNetworkTokensNetworkTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networkTokens(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNetworkTokensNetworkTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.networkTokens>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networkTokens>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.networkTokens>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.networkTokens>['patch']>[1]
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
    const mutationDefaults = getPatchNetworkTokensNetworkTokenIdMutationOptions<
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

export function getPostPaymentInstrumentGroupsMutationKey() {
  return ['paymentInstrumentGroups', '/paymentInstrumentGroups', 'POST'] as const
}

export function getPostPaymentInstrumentGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentInstrumentGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.paymentInstrumentGroups.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.paymentInstrumentGroups.post>[0]
      options?: Parameters<typeof client.paymentInstrumentGroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInstrumentGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentInstrumentGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInstrumentGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentInstrumentGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.paymentInstrumentGroups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.paymentInstrumentGroups.post>[0]
            options?: Parameters<typeof client.paymentInstrumentGroups.post>[1]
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
    const mutationDefaults = getPostPaymentInstrumentGroupsMutationOptions<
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

export function getPaymentInstrumentGroupsIdQueryKey(
  params: Parameters<typeof client.paymentInstrumentGroups>[0],
) {
  return ['paymentInstrumentGroups', '/paymentInstrumentGroups/{id}', params] as const
}

export function getPaymentInstrumentGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstrumentGroups>[0],
  options?: Parameters<ReturnType<typeof client.paymentInstrumentGroups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentInstrumentGroupsIdQueryKey>
  >({
    queryKey: getPaymentInstrumentGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .paymentInstrumentGroups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentInstrumentGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.paymentInstrumentGroups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentInstrumentGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentInstrumentGroups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentInstrumentGroupsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPaymentInstrumentGroupsIdTransactionRulesQueryKey(
  params: Parameters<typeof client.paymentInstrumentGroups>[0],
) {
  return [
    'paymentInstrumentGroups',
    '/paymentInstrumentGroups/{id}/transactionRules',
    params,
  ] as const
}

export function getPaymentInstrumentGroupsIdTransactionRulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstrumentGroups>[0],
  options?: Parameters<
    ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentInstrumentGroupsIdTransactionRulesQueryKey>
  >({
    queryKey: getPaymentInstrumentGroupsIdTransactionRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .paymentInstrumentGroups(params)
        .transactionRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentInstrumentGroupsIdTransactionRules<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.paymentInstrumentGroups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentInstrumentGroupsIdTransactionRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentInstrumentGroupsIdTransactionRulesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostPaymentInstrumentsMutationKey() {
  return ['paymentInstruments', '/paymentInstruments', 'POST'] as const
}

export function getPostPaymentInstrumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentInstruments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.paymentInstruments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.paymentInstruments.post>[0]
      options?: Parameters<typeof client.paymentInstruments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInstrumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentInstruments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInstruments<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentInstruments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.paymentInstruments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.paymentInstruments.post>[0]
            options?: Parameters<typeof client.paymentInstruments.post>[1]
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
    const mutationDefaults = getPostPaymentInstrumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPaymentInstrumentsRevealMutationKey() {
  return ['paymentInstruments', '/paymentInstruments/reveal', 'POST'] as const
}

export function getPostPaymentInstrumentsRevealMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.paymentInstruments.reveal.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.paymentInstruments.reveal.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.paymentInstruments.reveal.post>[0]
      options?: Parameters<typeof client.paymentInstruments.reveal.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInstrumentsRevealMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentInstruments.reveal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInstrumentsReveal<
  TError = Exclude<
    Awaited<ReturnType<typeof client.paymentInstruments.reveal.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.paymentInstruments.reveal.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.paymentInstruments.reveal.post>[0]
            options?: Parameters<typeof client.paymentInstruments.reveal.post>[1]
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
    const mutationDefaults = getPostPaymentInstrumentsRevealMutationOptions<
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

export function getPaymentInstrumentsIdQueryKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return ['paymentInstruments', '/paymentInstruments/{id}', params] as const
}

export function getPaymentInstrumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: Parameters<ReturnType<typeof client.paymentInstruments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentInstrumentsIdQueryKey>
  >({
    queryKey: getPaymentInstrumentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .paymentInstruments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentInstrumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentInstrumentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentInstrumentsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchPaymentInstrumentsIdMutationKey() {
  return ['paymentInstruments', '/paymentInstruments/{id}', 'PATCH'] as const
}

export function getPatchPaymentInstrumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.paymentInstruments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.paymentInstruments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.paymentInstruments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPaymentInstrumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentInstruments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPaymentInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.paymentInstruments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.paymentInstruments>['patch']>[1]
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
    const mutationDefaults = getPatchPaymentInstrumentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPaymentInstrumentsIdNetworkTokenActivationDataQueryKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return [
    'paymentInstruments',
    '/paymentInstruments/{id}/networkTokenActivationData',
    params,
  ] as const
}

export function getPaymentInstrumentsIdNetworkTokenActivationDataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: Parameters<
    ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentInstrumentsIdNetworkTokenActivationDataQueryKey>
  >({
    queryKey: getPaymentInstrumentsIdNetworkTokenActivationDataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .paymentInstruments(params)
        .networkTokenActivationData.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentInstrumentsIdNetworkTokenActivationData<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentInstrumentsIdNetworkTokenActivationDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentInstrumentsIdNetworkTokenActivationDataQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostPaymentInstrumentsIdNetworkTokenActivationDataMutationKey() {
  return [
    'paymentInstruments',
    '/paymentInstruments/{id}/networkTokenActivationData',
    'POST',
  ] as const
}

export function getPostPaymentInstrumentsIdNetworkTokenActivationDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.paymentInstruments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInstrumentsIdNetworkTokenActivationDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .paymentInstruments(params)
        .networkTokenActivationData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInstrumentsIdNetworkTokenActivationData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']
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
    const mutationDefaults = getPostPaymentInstrumentsIdNetworkTokenActivationDataMutationOptions<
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

export function getPaymentInstrumentsIdNetworkTokensQueryKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return ['paymentInstruments', '/paymentInstruments/{id}/networkTokens', params] as const
}

export function getPaymentInstrumentsIdNetworkTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: Parameters<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentInstrumentsIdNetworkTokensQueryKey>
  >({
    queryKey: getPaymentInstrumentsIdNetworkTokensQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .paymentInstruments(params)
        .networkTokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentInstrumentsIdNetworkTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentInstrumentsIdNetworkTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentInstrumentsIdNetworkTokensQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPaymentInstrumentsIdRevealQueryKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return ['paymentInstruments', '/paymentInstruments/{id}/reveal', params] as const
}

export function getPaymentInstrumentsIdRevealQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: Parameters<ReturnType<typeof client.paymentInstruments>['reveal']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentInstrumentsIdRevealQueryKey>
  >({
    queryKey: getPaymentInstrumentsIdRevealQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .paymentInstruments(params)
        .reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentInstrumentsIdReveal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentInstrumentsIdRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['reveal']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentInstrumentsIdRevealQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPaymentInstrumentsIdTransactionRulesQueryKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return ['paymentInstruments', '/paymentInstruments/{id}/transactionRules', params] as const
}

export function getPaymentInstrumentsIdTransactionRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: Parameters<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentInstrumentsIdTransactionRulesQueryKey>
  >({
    queryKey: getPaymentInstrumentsIdTransactionRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .paymentInstruments(params)
        .transactionRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentInstrumentsIdTransactionRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentInstrumentsIdTransactionRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentInstrumentsIdTransactionRulesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostPinsChangeMutationKey() {
  return ['pins', '/pins/change', 'POST'] as const
}

export function getPostPinsChangeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.change.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pins.change.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pins.change.post>[0]
      options?: Parameters<typeof client.pins.change.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsChangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pins.change.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPinsChange<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.change.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pins.change.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pins.change.post>[0]
            options?: Parameters<typeof client.pins.change.post>[1]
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
    const mutationDefaults = getPostPinsChangeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPinsRevealMutationKey() {
  return ['pins', '/pins/reveal', 'POST'] as const
}

export function getPostPinsRevealMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.reveal.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pins.reveal.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pins.reveal.post>[0]
      options?: Parameters<typeof client.pins.reveal.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsRevealMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pins.reveal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPinsReveal<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.reveal.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pins.reveal.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pins.reveal.post>[0]
            options?: Parameters<typeof client.pins.reveal.post>[1]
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
    const mutationDefaults = getPostPinsRevealMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPublicKeyQueryKey(options?: Parameters<typeof client.publicKey.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['publicKey', '/publicKey', keyArgs] as const
}

export function getPublicKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publicKey.get>>['error'], null>,
>(options?: Parameters<typeof client.publicKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPublicKeyQueryKey>
  >({
    queryKey: getPublicKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.publicKey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPublicKey<
  TData = Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publicKey.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPublicKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publicKey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPublicKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRegisteredDevicesQueryKey(
  options: Parameters<typeof client.registeredDevices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registeredDevices', '/registeredDevices', keyArgs] as const
}

export function getRegisteredDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.registeredDevices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registeredDevices.get>>['error'], null>,
>(options: Parameters<typeof client.registeredDevices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.registeredDevices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegisteredDevicesQueryKey>
  >({
    queryKey: getRegisteredDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.registeredDevices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRegisteredDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.registeredDevices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registeredDevices.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.registeredDevices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegisteredDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.registeredDevices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRegisteredDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRegisteredDevicesMutationKey() {
  return ['registeredDevices', '/registeredDevices', 'POST'] as const
}

export function getPostRegisteredDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.registeredDevices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.registeredDevices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.registeredDevices.post>[0]
      options?: Parameters<typeof client.registeredDevices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisteredDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registeredDevices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRegisteredDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.registeredDevices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.registeredDevices.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.registeredDevices.post>[0]
            options?: Parameters<typeof client.registeredDevices.post>[1]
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
    const mutationDefaults = getPostRegisteredDevicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRegisteredDevicesDeviceIdAssociationsMutationKey() {
  return ['registeredDevices', '/registeredDevices/{deviceId}/associations', 'POST'] as const
}

export function getPostRegisteredDevicesDeviceIdAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.registeredDevices>['associations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registeredDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['associations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registeredDevices>['associations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.registeredDevices>['associations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisteredDevicesDeviceIdAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .registeredDevices(params)
        .associations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRegisteredDevicesDeviceIdAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.registeredDevices>['associations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registeredDevices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.registeredDevices>['associations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.registeredDevices>['associations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.registeredDevices>['associations']['post']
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
    const mutationDefaults = getPostRegisteredDevicesDeviceIdAssociationsMutationOptions<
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

export function getPatchRegisteredDevicesDeviceIdAssociationsMutationKey() {
  return ['registeredDevices', '/registeredDevices/{deviceId}/associations', 'PATCH'] as const
}

export function getPatchRegisteredDevicesDeviceIdAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.registeredDevices>['associations']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registeredDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['associations']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registeredDevices>['associations']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.registeredDevices>['associations']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRegisteredDevicesDeviceIdAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .registeredDevices(params)
        .associations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRegisteredDevicesDeviceIdAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.registeredDevices>['associations']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registeredDevices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.registeredDevices>['associations']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.registeredDevices>['associations']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.registeredDevices>['associations']['patch']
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
    const mutationDefaults = getPatchRegisteredDevicesDeviceIdAssociationsMutationOptions<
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

export function getDeleteRegisteredDevicesIdMutationKey() {
  return ['registeredDevices', '/registeredDevices/{id}', 'DELETE'] as const
}

export function getDeleteRegisteredDevicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registeredDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.registeredDevices>['delete']>[0]
      options: Parameters<ReturnType<typeof client.registeredDevices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRegisteredDevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registeredDevices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRegisteredDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registeredDevices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.registeredDevices>['delete']>[0]
            options: Parameters<ReturnType<typeof client.registeredDevices>['delete']>[1]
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
    const mutationDefaults = getDeleteRegisteredDevicesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchRegisteredDevicesIdMutationKey() {
  return ['registeredDevices', '/registeredDevices/{id}', 'PATCH'] as const
}

export function getPatchRegisteredDevicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registeredDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registeredDevices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.registeredDevices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRegisteredDevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registeredDevices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRegisteredDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registeredDevices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.registeredDevices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.registeredDevices>['patch']>[1]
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
    const mutationDefaults = getPatchRegisteredDevicesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransactionRulesMutationKey() {
  return ['transactionRules', '/transactionRules', 'POST'] as const
}

export function getPostTransactionRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionRules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactionRules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactionRules.post>[0]
      options?: Parameters<typeof client.transactionRules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactionRules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransactionRules<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionRules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactionRules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactionRules.post>[0]
            options?: Parameters<typeof client.transactionRules.post>[1]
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
    const mutationDefaults = getPostTransactionRulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTransactionRulesTransactionRuleIdQueryKey(
  params: Parameters<typeof client.transactionRules>[0],
) {
  return ['transactionRules', '/transactionRules/{transactionRuleId}', params] as const
}

export function getTransactionRulesTransactionRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactionRules>[0],
  options?: Parameters<ReturnType<typeof client.transactionRules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionRulesTransactionRuleIdQueryKey>
  >({
    queryKey: getTransactionRulesTransactionRuleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transactionRules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTransactionRulesTransactionRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.transactionRules>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionRulesTransactionRuleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactionRules>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTransactionRulesTransactionRuleIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteTransactionRulesTransactionRuleIdMutationKey() {
  return ['transactionRules', '/transactionRules/{transactionRuleId}', 'DELETE'] as const
}

export function getDeleteTransactionRulesTransactionRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactionRules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactionRules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transactionRules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transactionRules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransactionRulesTransactionRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactionRules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTransactionRulesTransactionRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transactionRules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactionRules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.transactionRules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.transactionRules>['delete']>[1]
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
    const mutationDefaults = getDeleteTransactionRulesTransactionRuleIdMutationOptions<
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

export function getPatchTransactionRulesTransactionRuleIdMutationKey() {
  return ['transactionRules', '/transactionRules/{transactionRuleId}', 'PATCH'] as const
}

export function getPatchTransactionRulesTransactionRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactionRules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactionRules>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactionRules>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.transactionRules>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTransactionRulesTransactionRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactionRules(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchTransactionRulesTransactionRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transactionRules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactionRules>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transactionRules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.transactionRules>['patch']>[1]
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
    const mutationDefaults = getPatchTransactionRulesTransactionRuleIdMutationOptions<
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

export function getPostTransferRoutesCalculateMutationKey() {
  return ['transferRoutes', '/transferRoutes/calculate', 'POST'] as const
}

export function getPostTransferRoutesCalculateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transferRoutes.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transferRoutes.calculate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transferRoutes.calculate.post>[0]
      options?: Parameters<typeof client.transferRoutes.calculate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferRoutesCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transferRoutes.calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransferRoutesCalculate<
  TError = Exclude<Awaited<ReturnType<typeof client.transferRoutes.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transferRoutes.calculate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transferRoutes.calculate.post>[0]
            options?: Parameters<typeof client.transferRoutes.calculate.post>[1]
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
    const mutationDefaults = getPostTransferRoutesCalculateMutationOptions<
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

export function getPostValidateBankAccountIdentificationMutationKey() {
  return [
    'validateBankAccountIdentification',
    '/validateBankAccountIdentification',
    'POST',
  ] as const
}

export function getPostValidateBankAccountIdentificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.validateBankAccountIdentification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.validateBankAccountIdentification.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.validateBankAccountIdentification.post>[0]
      options?: Parameters<typeof client.validateBankAccountIdentification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidateBankAccountIdentificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validateBankAccountIdentification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostValidateBankAccountIdentification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.validateBankAccountIdentification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.validateBankAccountIdentification.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.validateBankAccountIdentification.post>[0]
            options?: Parameters<typeof client.validateBankAccountIdentification.post>[1]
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
    const mutationDefaults = getPostValidateBankAccountIdentificationMutationOptions<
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

export function getAccountHoldersIdTaxFormSummaryQueryKey(
  params: Parameters<typeof client.accountHolders>[0],
  options: Parameters<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accountHolders', '/accountHolders/{id}/taxFormSummary', params, keyArgs] as const
}

export function getAccountHoldersIdTaxFormSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountHolders>[0],
  options: Parameters<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountHoldersIdTaxFormSummaryQueryKey>
  >({
    queryKey: getAccountHoldersIdTaxFormSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accountHolders(params)
        .taxFormSummary.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountHoldersIdTaxFormSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accountHolders>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountHoldersIdTaxFormSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountHoldersIdTaxFormSummaryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules',
    params,
    keyArgs,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryKey>
  >({
    queryKey: getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .payoutSchedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsBalanceAccountIdPayoutSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostBalanceAccountsBalanceAccountIdPayoutSchedulesMutationKey() {
  return ['balanceAccounts', '/balanceAccounts/{balanceAccountId}/payoutSchedules', 'POST'] as const
}

export function getPostBalanceAccountsBalanceAccountIdPayoutSchedulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.balanceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBalanceAccountsBalanceAccountIdPayoutSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .payoutSchedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBalanceAccountsBalanceAccountIdPayoutSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']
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
    const mutationDefaults = getPostBalanceAccountsBalanceAccountIdPayoutSchedulesMutationOptions<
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

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
) {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}',
    params,
    params2,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryKey>
  >({
    queryKey: getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .payoutSchedules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsBalanceAccountIdPayoutSchedulesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdMutationKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}',
    'DELETE',
  ] as const
}

export function getDeleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .payoutSchedules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBalanceAccountsBalanceAccountIdPayoutSchedulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']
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
      getDeleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdMutationOptions<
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

export function getPatchBalanceAccountsBalanceAccountIdPayoutSchedulesIdMutationKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}',
    'PATCH',
  ] as const
}

export function getPatchBalanceAccountsBalanceAccountIdPayoutSchedulesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBalanceAccountsBalanceAccountIdPayoutSchedulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .payoutSchedules(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBalanceAccountsBalanceAccountIdPayoutSchedulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']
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
      getPatchBalanceAccountsBalanceAccountIdPayoutSchedulesIdMutationOptions<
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

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['executions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}/executions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.balanceAccounts>['payoutSchedules']
        >['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.balanceAccounts>['payoutSchedules']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['executions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.balanceAccounts>['payoutSchedules']
          >['executions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryKey>
  >({
    queryKey: getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .payoutSchedules(params2)
        .executions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.balanceAccounts>['payoutSchedules']
        >['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.balanceAccounts>['payoutSchedules']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.balanceAccounts>['payoutSchedules']
                >['executions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['executions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/recurringTopUps',
    params,
    keyArgs,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryKey>
  >({
    queryKey: getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .recurringTopUps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsBalanceAccountIdRecurringTopUps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostBalanceAccountsBalanceAccountIdRecurringTopUpsMutationKey() {
  return ['balanceAccounts', '/balanceAccounts/{balanceAccountId}/recurringTopUps', 'POST'] as const
}

export function getPostBalanceAccountsBalanceAccountIdRecurringTopUpsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.balanceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>[0]
      options?: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBalanceAccountsBalanceAccountIdRecurringTopUpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .recurringTopUps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBalanceAccountsBalanceAccountIdRecurringTopUps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']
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
    const mutationDefaults = getPostBalanceAccountsBalanceAccountIdRecurringTopUpsMutationOptions<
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

export function getDeleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdMutationKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/recurringTopUps/{topUpId}',
    'DELETE',
  ] as const
}

export function getDeleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .recurringTopUps(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']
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
      getDeleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdMutationOptions<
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

export function getPatchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdMutationKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/recurringTopUps/{topUpId}',
    'PATCH',
  ] as const
}

export function getPatchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .recurringTopUps(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']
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
      getPatchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdMutationOptions<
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

export function getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}/executions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryKey>
  >({
    queryKey: getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .sweeps(params2)
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsBalanceAccountIdSweepsSweepIdExecutions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBalanceAccountsIdTransferLimitsQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balanceAccounts', '/balanceAccounts/{id}/transferLimits', params, keyArgs] as const
}

export function getBalanceAccountsIdTransferLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsIdTransferLimitsQueryKey>
  >({
    queryKey: getBalanceAccountsIdTransferLimitsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .transferLimits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsIdTransferLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsIdTransferLimitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsIdTransferLimitsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostBalanceAccountsIdTransferLimitsMutationKey() {
  return ['balanceAccounts', '/balanceAccounts/{id}/transferLimits', 'POST'] as const
}

export function getPostBalanceAccountsIdTransferLimitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.balanceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>[0]
      options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBalanceAccountsIdTransferLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .transferLimits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBalanceAccountsIdTransferLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.balanceAccounts>['transferLimits']['post']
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
    const mutationDefaults = getPostBalanceAccountsIdTransferLimitsMutationOptions<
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

export function getPostBalanceAccountsIdTransferLimitsApproveMutationKey() {
  return ['balanceAccounts', '/balanceAccounts/{id}/transferLimits/approve', 'POST'] as const
}

export function getPostBalanceAccountsIdTransferLimitsApproveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.balanceAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBalanceAccountsIdTransferLimitsApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .transferLimits.approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBalanceAccountsIdTransferLimitsApprove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']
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
    const mutationDefaults = getPostBalanceAccountsIdTransferLimitsApproveMutationOptions<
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

export function getBalanceAccountsIdTransferLimitsCurrentQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<
    ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{id}/transferLimits/current',
    params,
    keyArgs,
  ] as const
}

export function getBalanceAccountsIdTransferLimitsCurrentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  options?: Parameters<
    ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsIdTransferLimitsCurrentQueryKey>
  >({
    queryKey: getBalanceAccountsIdTransferLimitsCurrentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .transferLimits.current.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsIdTransferLimitsCurrent<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsIdTransferLimitsCurrentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsIdTransferLimitsCurrentQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBalanceAccountsIdTransferLimitsTransferLimitIdQueryKey(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0],
) {
  return [
    'balanceAccounts',
    '/balanceAccounts/{id}/transferLimits/{transferLimitId}',
    params,
    params2,
  ] as const
}

export function getBalanceAccountsIdTransferLimitsTransferLimitIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceAccountsIdTransferLimitsTransferLimitIdQueryKey>
  >({
    queryKey: getBalanceAccountsIdTransferLimitsTransferLimitIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .transferLimits(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceAccountsIdTransferLimitsTransferLimitId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceAccountsIdTransferLimitsTransferLimitIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalanceAccountsIdTransferLimitsTransferLimitIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteBalanceAccountsIdTransferLimitsTransferLimitIdMutationKey() {
  return [
    'balanceAccounts',
    '/balanceAccounts/{id}/transferLimits/{transferLimitId}',
    'DELETE',
  ] as const
}

export function getDeleteBalanceAccountsIdTransferLimitsTransferLimitIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balanceAccounts>[0],
  params2: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBalanceAccountsIdTransferLimitsTransferLimitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balanceAccounts(params)
        .transferLimits(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBalanceAccountsIdTransferLimitsTransferLimitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balanceAccounts>[0],
  params2: () => Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']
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
    const mutationDefaults = getDeleteBalanceAccountsIdTransferLimitsTransferLimitIdMutationOptions<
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

export function getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/payoutSchedules',
    params,
    keyArgs,
  ] as const
}

export function getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryKey>
  >({
    queryKey: getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .payoutSchedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalancePlatformsBalancePlatformIdPayoutSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>[0],
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/payoutSchedules/{id}',
    params,
    params2,
  ] as const
}

export function getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryKey>
  >({
    queryKey: getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .payoutSchedules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalancePlatformsBalancePlatformIdPayoutSchedulesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  params2: () => Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings',
    params,
    params2,
  ] as const
}

export function getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryKey>
  >({
    queryKey: getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .webhooks(params2)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  params2: () => Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.balancePlatforms>['webhooks']
                >['settings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsMutationKey() {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings',
    'POST',
  ] as const
}

export function getPostBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .webhooks(params2)
        .settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  params2: () => Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.balancePlatforms>['webhooks']
                >['settings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['post']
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
      getPostBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsMutationOptions<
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

export function getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
    params,
    params2,
    params3,
  ] as const
}

export function getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryKey
    >
  >({
    queryKey: getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .webhooks(params2)
        .settings(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  params2: () => Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdMutationKey() {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
    'DELETE',
  ] as const
}

export function getDeleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .webhooks(params2)
        .settings(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  params2: () => Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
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
      getDeleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdMutationOptions<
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

export function getPatchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdMutationKey() {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
    'PATCH',
  ] as const
}

export function getPatchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .webhooks(params2)
        .settings(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  params2: () => Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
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
      getPatchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdMutationOptions<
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

export function getBalancePlatformsIdTransferLimitsQueryKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balancePlatforms', '/balancePlatforms/{id}/transferLimits', params, keyArgs] as const
}

export function getBalancePlatformsIdTransferLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalancePlatformsIdTransferLimitsQueryKey>
  >({
    queryKey: getBalancePlatformsIdTransferLimitsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .transferLimits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalancePlatformsIdTransferLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalancePlatformsIdTransferLimitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalancePlatformsIdTransferLimitsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostBalancePlatformsIdTransferLimitsMutationKey() {
  return ['balancePlatforms', '/balancePlatforms/{id}/transferLimits', 'POST'] as const
}

export function getPostBalancePlatformsIdTransferLimitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.balancePlatforms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>[0]
      options?: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBalancePlatformsIdTransferLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .transferLimits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBalancePlatformsIdTransferLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.balancePlatforms>['transferLimits']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.balancePlatforms>['transferLimits']['post']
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
    const mutationDefaults = getPostBalancePlatformsIdTransferLimitsMutationOptions<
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

export function getBalancePlatformsIdTransferLimitsTransferLimitIdQueryKey(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0],
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{id}/transferLimits/{transferLimitId}',
    params,
    params2,
  ] as const
}

export function getBalancePlatformsIdTransferLimitsTransferLimitIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalancePlatformsIdTransferLimitsTransferLimitIdQueryKey>
  >({
    queryKey: getBalancePlatformsIdTransferLimitsTransferLimitIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .transferLimits(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalancePlatformsIdTransferLimitsTransferLimitId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  params2: () => Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalancePlatformsIdTransferLimitsTransferLimitIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBalancePlatformsIdTransferLimitsTransferLimitIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteBalancePlatformsIdTransferLimitsTransferLimitIdMutationKey() {
  return [
    'balancePlatforms',
    '/balancePlatforms/{id}/transferLimits/{transferLimitId}',
    'DELETE',
  ] as const
}

export function getDeleteBalancePlatformsIdTransferLimitsTransferLimitIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.balancePlatforms>[0],
  params2: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBalancePlatformsIdTransferLimitsTransferLimitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .balancePlatforms(params)
        .transferLimits(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBalancePlatformsIdTransferLimitsTransferLimitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.balancePlatforms>[0],
  params2: () => Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']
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
      getDeleteBalancePlatformsIdTransferLimitsTransferLimitIdMutationOptions<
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

export function getMandatesQueryKey(options?: Parameters<typeof client.mandates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mandates', '/mandates', keyArgs] as const
}

export function getMandatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mandates.get>>['error'], null>,
>(options?: Parameters<typeof client.mandates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMandatesQueryKey>
  >({
    queryKey: getMandatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mandates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMandates<
  TData = Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mandates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMandatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mandates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMandatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMandatesMandateIdQueryKey(params: Parameters<typeof client.mandates>[0]) {
  return ['mandates', '/mandates/{mandateId}', params] as const
}

export function getMandatesMandateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mandates>[0],
  options?: Parameters<ReturnType<typeof client.mandates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMandatesMandateIdQueryKey>
  >({
    queryKey: getMandatesMandateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mandates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMandatesMandateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.mandates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMandatesMandateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mandates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMandatesMandateIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchMandatesMandateIdMutationKey() {
  return ['mandates', '/mandates/{mandateId}', 'PATCH'] as const
}

export function getPatchMandatesMandateIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mandates>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mandates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mandates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mandates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.mandates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMandatesMandateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mandates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMandatesMandateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mandates>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mandates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mandates>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.mandates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.mandates>['patch']>[1]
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
    const mutationDefaults = getPatchMandatesMandateIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMandatesMandateIdCancelMutationKey() {
  return ['mandates', '/mandates/{mandateId}/cancel', 'POST'] as const
}

export function getPostMandatesMandateIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mandates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mandates>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mandates>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.mandates>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMandatesMandateIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mandates(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMandatesMandateIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mandates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mandates>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.mandates>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.mandates>['cancel']['post']>[1]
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
    const mutationDefaults = getPostMandatesMandateIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryKey(
  params: Parameters<typeof client.paymentInstruments>[0],
) {
  return [
    'paymentInstruments',
    '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    params,
  ] as const
}

export function getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentInstruments>[0],
  options?: Parameters<
    ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryKey>
  >({
    queryKey: getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .paymentInstruments(params)
        .authorisedCardUsers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationKey() {
  return [
    'paymentInstruments',
    '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    'POST',
  ] as const
}

export function getPostPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.paymentInstruments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .paymentInstruments(params)
        .authorisedCardUsers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']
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
      getPostPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationOptions<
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

export function getDeletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationKey() {
  return [
    'paymentInstruments',
    '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    'DELETE',
  ] as const
}

export function getDeletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.paymentInstruments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .paymentInstruments(params)
        .authorisedCardUsers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']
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
      getDeletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationOptions<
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

export function getPatchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationKey() {
  return [
    'paymentInstruments',
    '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    'PATCH',
  ] as const
}

export function getPatchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.paymentInstruments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .paymentInstruments(params)
        .authorisedCardUsers.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.paymentInstruments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']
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
      getPatchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationOptions<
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

export function getScaAssociationsQueryKey(
  options: Parameters<typeof client.scaAssociations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scaAssociations', '/scaAssociations', keyArgs] as const
}

export function getScaAssociationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.get>>['error'], null>,
>(options: Parameters<typeof client.scaAssociations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScaAssociationsQueryKey>
  >({
    queryKey: getScaAssociationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scaAssociations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createScaAssociations<
  TData = Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getScaAssociationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.scaAssociations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getScaAssociationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteScaAssociationsMutationKey() {
  return ['scaAssociations', '/scaAssociations', 'DELETE'] as const
}

export function getDeleteScaAssociationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scaAssociations.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scaAssociations.delete>[0]
      options: Parameters<typeof client.scaAssociations.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScaAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scaAssociations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteScaAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.scaAssociations.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.scaAssociations.delete>[0]
            options: Parameters<typeof client.scaAssociations.delete>[1]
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
    const mutationDefaults = getDeleteScaAssociationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchScaAssociationsMutationKey() {
  return ['scaAssociations', '/scaAssociations', 'PATCH'] as const
}

export function getPatchScaAssociationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scaAssociations.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scaAssociations.patch>[0]
      options: Parameters<typeof client.scaAssociations.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchScaAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scaAssociations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchScaAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.scaAssociations.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.scaAssociations.patch>[0]
            options: Parameters<typeof client.scaAssociations.patch>[1]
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
    const mutationDefaults = getPatchScaAssociationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostScaDevicesMutationKey() {
  return ['scaDevices', '/scaDevices', 'POST'] as const
}

export function getPostScaDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scaDevices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scaDevices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scaDevices.post>[0]
      options?: Parameters<typeof client.scaDevices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScaDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scaDevices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostScaDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.scaDevices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scaDevices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scaDevices.post>[0]
            options?: Parameters<typeof client.scaDevices.post>[1]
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
    const mutationDefaults = getPostScaDevicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteScaDevicesDeviceIdMutationKey() {
  return ['scaDevices', '/scaDevices/{deviceId}', 'DELETE'] as const
}

export function getDeleteScaDevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scaDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scaDevices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scaDevices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.scaDevices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScaDevicesDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scaDevices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteScaDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scaDevices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scaDevices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.scaDevices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.scaDevices>['delete']>[1]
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
    const mutationDefaults = getDeleteScaDevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchScaDevicesDeviceIdMutationKey() {
  return ['scaDevices', '/scaDevices/{deviceId}', 'PATCH'] as const
}

export function getPatchScaDevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scaDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scaDevices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scaDevices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.scaDevices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchScaDevicesDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scaDevices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchScaDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scaDevices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scaDevices>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.scaDevices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.scaDevices>['patch']>[1]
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
    const mutationDefaults = getPatchScaDevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostScaDevicesDeviceIdScaAssociationsMutationKey() {
  return ['scaDevices', '/scaDevices/{deviceId}/scaAssociations', 'POST'] as const
}

export function getPostScaDevicesDeviceIdScaAssociationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scaDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScaDevicesDeviceIdScaAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scaDevices(params).scaAssociations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostScaDevicesDeviceIdScaAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scaDevices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>[1]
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
    const mutationDefaults = getPostScaDevicesDeviceIdScaAssociationsMutationOptions<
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
