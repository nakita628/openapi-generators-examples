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

export function usePostAccountHolders<
  TError = Exclude<Awaited<ReturnType<typeof client.accountHolders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accountHolders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accountHolders.post>[0]
            options?: Parameters<typeof client.accountHolders.post>[1]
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
  const mutationDefaults = getPostAccountHoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountHoldersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
) {
  return ['accountHolders', '/accountHolders/{id}', toValue(params)] as const
}

export function getAccountHoldersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options?: Parameters<ReturnType<typeof client.accountHolders>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountHoldersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accountHolders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountHoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountHoldersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accountHolders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountHoldersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accountHolders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>) {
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
      const { data, error } = await client.accountHolders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountHoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountHoldersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountHoldersIdBalanceAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options?: Parameters<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accountHolders',
    '/accountHolders/{id}/balanceAccounts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAccountHoldersIdBalanceAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options?: Parameters<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountHoldersIdBalanceAccountsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accountHolders(toValue(params))
        .balanceAccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountHoldersIdBalanceAccounts<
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
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountHoldersIdBalanceAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accountHolders>['balanceAccounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountHoldersIdBalanceAccountsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accountHolders(toValue(params))
          .balanceAccounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountHoldersIdTaxFormsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options: Parameters<ReturnType<typeof client.accountHolders>['taxForms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accountHolders', '/accountHolders/{id}/taxForms', toValue(params), keyArgs] as const
}

export function getAccountHoldersIdTaxFormsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options: Parameters<ReturnType<typeof client.accountHolders>['taxForms']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountHoldersIdTaxFormsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accountHolders(toValue(params))
        .taxForms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountHoldersIdTaxForms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxForms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountHoldersIdTaxFormsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accountHolders>['taxForms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountHoldersIdTaxFormsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accountHolders(toValue(params))
          .taxForms.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountHoldersIdTransactionRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
) {
  return ['accountHolders', '/accountHolders/{id}/transactionRules', toValue(params)] as const
}

export function getAccountHoldersIdTransactionRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options?: Parameters<ReturnType<typeof client.accountHolders>['transactionRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountHoldersIdTransactionRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accountHolders(toValue(params))
        .transactionRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountHoldersIdTransactionRules<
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
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.accountHolders>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountHoldersIdTransactionRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accountHolders>['transactionRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountHoldersIdTransactionRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accountHolders(toValue(params))
          .transactionRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostBalanceAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceAccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.balanceAccounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.balanceAccounts.post>[0]
            options?: Parameters<typeof client.balanceAccounts.post>[1]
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
  const mutationDefaults = getPostBalanceAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBalanceAccountsBalanceAccountIdSweepsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdSweepsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>[0],
) {
  return {
    queryKey: computed(() => getBalanceAccountsBalanceAccountIdSweepsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .sweeps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsBalanceAccountIdSweeps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsBalanceAccountIdSweepsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceAccountsBalanceAccountIdSweepsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .sweeps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>) {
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
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .sweeps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBalanceAccountsBalanceAccountIdSweeps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBalanceAccountsBalanceAccountIdSweepsMutationOptions<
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

export function getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0]>,
) {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .sweeps(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsBalanceAccountIdSweepsSweepId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceAccountsBalanceAccountIdSweepsSweepIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .sweeps(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0]>,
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
        .balanceAccounts(toValue(params))
        .sweeps(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBalanceAccountsBalanceAccountIdSweepsSweepId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBalanceAccountsBalanceAccountIdSweepsSweepIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0]>,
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
        .balanceAccounts(toValue(params))
        .sweeps(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBalanceAccountsBalanceAccountIdSweepsSweepId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBalanceAccountsBalanceAccountIdSweepsSweepIdMutationOptions<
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

export function getBalanceAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
) {
  return ['balanceAccounts', '/balanceAccounts/{id}', toValue(params)] as const
}

export function getBalanceAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getBalanceAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBalanceAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>) {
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
      const { data, error } = await client.balanceAccounts(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBalanceAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBalanceAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBalanceAccountsIdPaymentInstrumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{id}/paymentInstruments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalanceAccountsIdPaymentInstrumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>[0],
) {
  return {
    queryKey: computed(() => getBalanceAccountsIdPaymentInstrumentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .paymentInstruments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsIdPaymentInstruments<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsIdPaymentInstrumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['paymentInstruments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceAccountsIdPaymentInstrumentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .paymentInstruments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalanceAccountsIdTransactionRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
) {
  return ['balanceAccounts', '/balanceAccounts/{id}/transactionRules', toValue(params)] as const
}

export function getBalanceAccountsIdTransactionRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getBalanceAccountsIdTransactionRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .transactionRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsIdTransactionRules<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsIdTransactionRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['transactionRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBalanceAccountsIdTransactionRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .transactionRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalancePlatformsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
) {
  return ['balancePlatforms', '/balancePlatforms/{id}', toValue(params)] as const
}

export function getBalancePlatformsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['get']>[0],
) {
  return {
    queryKey: computed(() => getBalancePlatformsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balancePlatforms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalancePlatformsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balancePlatforms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBalancePlatformsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBalancePlatformsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balancePlatforms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalancePlatformsIdAccountHoldersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balancePlatforms',
    '/balancePlatforms/{id}/accountHolders',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalancePlatformsIdAccountHoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>[0],
) {
  return {
    queryKey: computed(() => getBalancePlatformsIdAccountHoldersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balancePlatforms(toValue(params))
        .accountHolders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalancePlatformsIdAccountHolders<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalancePlatformsIdAccountHoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['accountHolders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBalancePlatformsIdAccountHoldersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balancePlatforms(toValue(params))
          .accountHolders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalancePlatformsIdTransactionRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
) {
  return ['balancePlatforms', '/balancePlatforms/{id}/transactionRules', toValue(params)] as const
}

export function getBalancePlatformsIdTransactionRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getBalancePlatformsIdTransactionRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balancePlatforms(toValue(params))
        .transactionRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalancePlatformsIdTransactionRules<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalancePlatformsIdTransactionRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['transactionRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBalancePlatformsIdTransactionRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balancePlatforms(toValue(params))
          .transactionRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCardordersQueryKey(options?: Parameters<typeof client.cardorders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cardorders', '/cardorders', keyArgs] as const
}

export function getCardordersQueryOptions(options?: Parameters<typeof client.cardorders.get>[0]) {
  return {
    queryKey: getCardordersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cardorders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCardorders<
  TData = Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cardorders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cardorders.get>>, { error: null }>['data'],
          ReturnType<typeof getCardordersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cardorders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCardordersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cardorders.get({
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

export function getCardordersIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cardorders>[0]>,
  options?: Parameters<ReturnType<typeof client.cardorders>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cardorders', '/cardorders/{id}/items', toValue(params), keyArgs] as const
}

export function getCardordersIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cardorders>[0]>,
  options?: Parameters<ReturnType<typeof client.cardorders>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getCardordersIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cardorders(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCardordersIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cardorders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cardorders>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardordersIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cardorders>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardordersIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cardorders(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGrantAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.grantAccounts>[0]>,
) {
  return ['grantAccounts', '/grantAccounts/{id}', toValue(params)] as const
}

export function getGrantAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.grantAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getGrantAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .grantAccounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGrantAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grantAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGrantAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGrantAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .grantAccounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGrantOffersQueryKey(options: Parameters<typeof client.grantOffers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['grantOffers', '/grantOffers', keyArgs] as const
}

export function getGrantOffersQueryOptions(options: Parameters<typeof client.grantOffers.get>[0]) {
  return {
    queryKey: getGrantOffersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.grantOffers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGrantOffers<
  TData = Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
          ReturnType<typeof getGrantOffersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.grantOffers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGrantOffersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.grantOffers.get({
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

export function getGrantOffersGrantOfferIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.grantOffers>[0]>,
) {
  return ['grantOffers', '/grantOffers/{grantOfferId}', toValue(params)] as const
}

export function getGrantOffersGrantOfferIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.grantOffers>[0]>,
  options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0],
) {
  return {
    queryKey: computed(() => getGrantOffersGrantOfferIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .grantOffers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGrantOffersGrantOfferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grantOffers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGrantOffersGrantOfferIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGrantOffersGrantOfferIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .grantOffers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworkTokensNetworkTokenIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networkTokens>[0]>,
) {
  return ['networkTokens', '/networkTokens/{networkTokenId}', toValue(params)] as const
}

export function getNetworkTokensNetworkTokenIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networkTokens>[0]>,
  options?: Parameters<ReturnType<typeof client.networkTokens>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworkTokensNetworkTokenIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networkTokens(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNetworkTokensNetworkTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.networkTokens>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networkTokens>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworkTokensNetworkTokenIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networkTokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNetworkTokensNetworkTokenIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networkTokens(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networkTokens>[0]>) {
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
      const { data, error } = await client.networkTokens(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNetworkTokensNetworkTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networkTokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.networkTokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNetworkTokensNetworkTokenIdMutationOptions<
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

export function usePostPaymentInstrumentGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentInstrumentGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentInstrumentGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentInstrumentGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstrumentGroups>[0]>,
) {
  return ['paymentInstrumentGroups', '/paymentInstrumentGroups/{id}', toValue(params)] as const
}

export function getPaymentInstrumentGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstrumentGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.paymentInstrumentGroups>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentInstrumentGroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .paymentInstrumentGroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentInstrumentGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstrumentGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentInstrumentGroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentInstrumentGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentInstrumentGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentInstrumentGroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .paymentInstrumentGroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPaymentInstrumentGroupsIdTransactionRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstrumentGroups>[0]>,
) {
  return [
    'paymentInstrumentGroups',
    '/paymentInstrumentGroups/{id}/transactionRules',
    toValue(params),
  ] as const
}

export function getPaymentInstrumentGroupsIdTransactionRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstrumentGroups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPaymentInstrumentGroupsIdTransactionRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .paymentInstrumentGroups(toValue(params))
        .transactionRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentInstrumentGroupsIdTransactionRules<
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
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstrumentGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentInstrumentGroupsIdTransactionRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.paymentInstrumentGroups>['transactionRules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentInstrumentGroupsIdTransactionRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .paymentInstrumentGroups(toValue(params))
          .transactionRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostPaymentInstruments<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentInstruments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentInstrumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostPaymentInstrumentsReveal<
  TError = Exclude<
    Awaited<ReturnType<typeof client.paymentInstruments.reveal.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentInstrumentsRevealMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentInstrumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
) {
  return ['paymentInstruments', '/paymentInstruments/{id}', toValue(params)] as const
}

export function getPaymentInstrumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: Parameters<ReturnType<typeof client.paymentInstruments>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentInstrumentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .paymentInstruments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentInstrumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentInstrumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentInstrumentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .paymentInstruments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>) {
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
      const { data, error } = await client.paymentInstruments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPaymentInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPaymentInstrumentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPaymentInstrumentsIdNetworkTokenActivationDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
) {
  return [
    'paymentInstruments',
    '/paymentInstruments/{id}/networkTokenActivationData',
    toValue(params),
  ] as const
}

export function getPaymentInstrumentsIdNetworkTokenActivationDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: Parameters<
    ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPaymentInstrumentsIdNetworkTokenActivationDataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .paymentInstruments(toValue(params))
        .networkTokenActivationData.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentInstrumentsIdNetworkTokenActivationData<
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
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentInstrumentsIdNetworkTokenActivationDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentInstrumentsIdNetworkTokenActivationDataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .paymentInstruments(toValue(params))
          .networkTokenActivationData.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>) {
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
        .paymentInstruments(toValue(params))
        .networkTokenActivationData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentInstrumentsIdNetworkTokenActivationData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokenActivationData']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentInstrumentsIdNetworkTokenActivationDataMutationOptions<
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

export function getPaymentInstrumentsIdNetworkTokensQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
) {
  return ['paymentInstruments', '/paymentInstruments/{id}/networkTokens', toValue(params)] as const
}

export function getPaymentInstrumentsIdNetworkTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: Parameters<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentInstrumentsIdNetworkTokensQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .paymentInstruments(toValue(params))
        .networkTokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentInstrumentsIdNetworkTokens<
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
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentInstrumentsIdNetworkTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['networkTokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentInstrumentsIdNetworkTokensQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .paymentInstruments(toValue(params))
          .networkTokens.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPaymentInstrumentsIdRevealQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
) {
  return ['paymentInstruments', '/paymentInstruments/{id}/reveal', toValue(params)] as const
}

export function getPaymentInstrumentsIdRevealQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: Parameters<ReturnType<typeof client.paymentInstruments>['reveal']['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentInstrumentsIdRevealQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .paymentInstruments(toValue(params))
        .reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentInstrumentsIdReveal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentInstruments>['reveal']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentInstrumentsIdRevealQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['reveal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentInstrumentsIdRevealQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .paymentInstruments(toValue(params))
          .reveal.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPaymentInstrumentsIdTransactionRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
) {
  return [
    'paymentInstruments',
    '/paymentInstruments/{id}/transactionRules',
    toValue(params),
  ] as const
}

export function getPaymentInstrumentsIdTransactionRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: Parameters<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentInstrumentsIdTransactionRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .paymentInstruments(toValue(params))
        .transactionRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentInstrumentsIdTransactionRules<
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
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentInstrumentsIdTransactionRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentInstruments>['transactionRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentInstrumentsIdTransactionRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .paymentInstruments(toValue(params))
          .transactionRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostPinsChange<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.change.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pins.change.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pins.change.post>[0]
            options?: Parameters<typeof client.pins.change.post>[1]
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
  const mutationDefaults = getPostPinsChangeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostPinsReveal<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.reveal.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pins.reveal.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pins.reveal.post>[0]
            options?: Parameters<typeof client.pins.reveal.post>[1]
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
  const mutationDefaults = getPostPinsRevealMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPublicKeyQueryKey(options?: Parameters<typeof client.publicKey.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['publicKey', '/publicKey', keyArgs] as const
}

export function getPublicKeyQueryOptions(options?: Parameters<typeof client.publicKey.get>[0]) {
  return {
    queryKey: getPublicKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.publicKey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePublicKey<
  TData = Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publicKey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.publicKey.get>>, { error: null }>['data'],
          ReturnType<typeof getPublicKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publicKey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPublicKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.publicKey.get({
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

export function getRegisteredDevicesQueryKey(
  options: Parameters<typeof client.registeredDevices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registeredDevices', '/registeredDevices', keyArgs] as const
}

export function getRegisteredDevicesQueryOptions(
  options: Parameters<typeof client.registeredDevices.get>[0],
) {
  return {
    queryKey: getRegisteredDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registeredDevices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegisteredDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.registeredDevices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registeredDevices.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.registeredDevices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.registeredDevices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegisteredDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.registeredDevices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegisteredDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registeredDevices.get({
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

export function usePostRegisteredDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.registeredDevices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegisteredDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.registeredDevices>[0]>) {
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
        .registeredDevices(toValue(params))
        .associations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegisteredDevicesDeviceIdAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.registeredDevices>['associations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registeredDevices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegisteredDevicesDeviceIdAssociationsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.registeredDevices>[0]>) {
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
        .registeredDevices(toValue(params))
        .associations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRegisteredDevicesDeviceIdAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.registeredDevices>['associations']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registeredDevices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRegisteredDevicesDeviceIdAssociationsMutationOptions<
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

export function getDeleteRegisteredDevicesIdMutationKey() {
  return ['registeredDevices', '/registeredDevices/{id}', 'DELETE'] as const
}

export function getDeleteRegisteredDevicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registeredDevices>[0]>) {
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
      const { data, error } = await client.registeredDevices(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRegisteredDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registeredDevices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRegisteredDevicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchRegisteredDevicesIdMutationKey() {
  return ['registeredDevices', '/registeredDevices/{id}', 'PATCH'] as const
}

export function getPatchRegisteredDevicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registeredDevices>[0]>) {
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
      const { data, error } = await client.registeredDevices(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRegisteredDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registeredDevices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registeredDevices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRegisteredDevicesIdMutationOptions<TError, TOnMutateResult>(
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

export function usePostTransactionRules<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionRules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransactionRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransactionRulesTransactionRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transactionRules>[0]>,
) {
  return ['transactionRules', '/transactionRules/{transactionRuleId}', toValue(params)] as const
}

export function getTransactionRulesTransactionRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transactionRules>[0]>,
  options?: Parameters<ReturnType<typeof client.transactionRules>['get']>[0],
) {
  return {
    queryKey: computed(() => getTransactionRulesTransactionRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .transactionRules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTransactionRulesTransactionRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactionRules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactionRules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransactionRulesTransactionRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactionRules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTransactionRulesTransactionRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .transactionRules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.transactionRules>[0]>) {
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
      const { data, error } = await client.transactionRules(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransactionRulesTransactionRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactionRules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTransactionRulesTransactionRuleIdMutationOptions<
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

export function getPatchTransactionRulesTransactionRuleIdMutationKey() {
  return ['transactionRules', '/transactionRules/{transactionRuleId}', 'PATCH'] as const
}

export function getPatchTransactionRulesTransactionRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.transactionRules>[0]>) {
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
      const { data, error } = await client.transactionRules(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTransactionRulesTransactionRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactionRules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactionRules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTransactionRulesTransactionRuleIdMutationOptions<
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

export function usePostTransferRoutesCalculate<
  TError = Exclude<Awaited<ReturnType<typeof client.transferRoutes.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransferRoutesCalculateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostValidateBankAccountIdentification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.validateBankAccountIdentification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostValidateBankAccountIdentificationMutationOptions<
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

export function getAccountHoldersIdTaxFormSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options: Parameters<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accountHolders',
    '/accountHolders/{id}/taxFormSummary',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAccountHoldersIdTaxFormSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options: Parameters<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountHoldersIdTaxFormSummaryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accountHolders(toValue(params))
        .taxFormSummary.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountHoldersIdTaxFormSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accountHolders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountHoldersIdTaxFormSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accountHolders>['taxFormSummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountHoldersIdTaxFormSummaryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accountHolders(toValue(params))
          .taxFormSummary.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .payoutSchedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsBalanceAccountIdPayoutSchedules<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceAccountsBalanceAccountIdPayoutSchedulesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .payoutSchedules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>) {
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
        .balanceAccounts(toValue(params))
        .payoutSchedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBalanceAccountsBalanceAccountIdPayoutSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBalanceAccountsBalanceAccountIdPayoutSchedulesMutationOptions<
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

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0]
  >,
) {
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .payoutSchedules(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsBalanceAccountIdPayoutSchedulesId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceAccountsBalanceAccountIdPayoutSchedulesIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .payoutSchedules(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0]
  >,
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
        .balanceAccounts(toValue(params))
        .payoutSchedules(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBalanceAccountsBalanceAccountIdPayoutSchedulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0]
  >,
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
        .balanceAccounts(toValue(params))
        .payoutSchedules(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBalanceAccountsBalanceAccountIdPayoutSchedulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBalanceAccountsBalanceAccountIdPayoutSchedulesIdMutationOptions<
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

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['executions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}/executions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['executions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .payoutSchedules(toValue(params2))
        .executions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['payoutSchedules']>['executions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .payoutSchedules(toValue(params2))
          .executions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/recurringTopUps',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .recurringTopUps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsBalanceAccountIdRecurringTopUps<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceAccountsBalanceAccountIdRecurringTopUpsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .recurringTopUps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>) {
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
        .balanceAccounts(toValue(params))
        .recurringTopUps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBalanceAccountsBalanceAccountIdRecurringTopUps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBalanceAccountsBalanceAccountIdRecurringTopUpsMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>[0]
  >,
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
        .balanceAccounts(toValue(params))
        .recurringTopUps(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>[0]
  >,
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
        .balanceAccounts(toValue(params))
        .recurringTopUps(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['recurringTopUps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdMutationOptions<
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

export function getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}/executions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .sweeps(toValue(params2))
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsBalanceAccountIdSweepsSweepIdExecutions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balanceAccounts>['sweeps']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['sweeps']>['executions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .sweeps(toValue(params2))
          .executions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalanceAccountsIdTransferLimitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{id}/transferLimits',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalanceAccountsIdTransferLimitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>[0],
) {
  return {
    queryKey: computed(() => getBalanceAccountsIdTransferLimitsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .transferLimits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsIdTransferLimits<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsIdTransferLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBalanceAccountsIdTransferLimitsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .transferLimits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>) {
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
        .balanceAccounts(toValue(params))
        .transferLimits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBalanceAccountsIdTransferLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBalanceAccountsIdTransferLimitsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>) {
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
        .balanceAccounts(toValue(params))
        .transferLimits.approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBalanceAccountsIdTransferLimitsApprove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']['approve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBalanceAccountsIdTransferLimitsApproveMutationOptions<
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

export function getBalanceAccountsIdTransferLimitsCurrentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceAccounts',
    '/balanceAccounts/{id}/transferLimits/current',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalanceAccountsIdTransferLimitsCurrentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getBalanceAccountsIdTransferLimitsCurrentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .transferLimits.current.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsIdTransferLimitsCurrent<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsIdTransferLimitsCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.balanceAccounts>['transferLimits']['current']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceAccountsIdTransferLimitsCurrentQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .transferLimits.current.get({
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

export function getBalanceAccountsIdTransferLimitsTransferLimitIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0]
  >,
) {
  return [
    'balanceAccounts',
    '/balanceAccounts/{id}/transferLimits/{transferLimitId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBalanceAccountsIdTransferLimitsTransferLimitIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBalanceAccountsIdTransferLimitsTransferLimitIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balanceAccounts(toValue(params))
        .transferLimits(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceAccountsIdTransferLimitsTransferLimitId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceAccountsIdTransferLimitsTransferLimitIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceAccountsIdTransferLimitsTransferLimitIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balanceAccounts(toValue(params))
          .transferLimits(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0]
  >,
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
        .balanceAccounts(toValue(params))
        .transferLimits(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBalanceAccountsIdTransferLimitsTransferLimitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balanceAccounts>['transferLimits']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceAccounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balanceAccounts>['transferLimits']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBalanceAccountsIdTransferLimitsTransferLimitIdMutationOptions<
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

export function getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/payoutSchedules',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balancePlatforms(toValue(params))
        .payoutSchedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalancePlatformsBalancePlatformIdPayoutSchedules<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalancePlatformsBalancePlatformIdPayoutSchedulesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balancePlatforms(toValue(params))
          .payoutSchedules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>[0]
  >,
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/payoutSchedules/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balancePlatforms(toValue(params))
        .payoutSchedules(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalancePlatformsBalancePlatformIdPayoutSchedulesId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['payoutSchedules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalancePlatformsBalancePlatformIdPayoutSchedulesIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balancePlatforms(toValue(params))
          .payoutSchedules(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balancePlatforms(toValue(params))
        .webhooks(toValue(params2))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balancePlatforms(toValue(params))
          .webhooks(toValue(params2))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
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
        .balancePlatforms(toValue(params))
        .webhooks(toValue(params2))
        .settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsMutationOptions<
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

export function getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']>[0]
  >,
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balancePlatforms(toValue(params))
        .webhooks(toValue(params2))
        .settings(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']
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
        getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balancePlatforms(toValue(params))
          .webhooks(toValue(params2))
          .settings(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']>[0]
  >,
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
        .balancePlatforms(toValue(params))
        .webhooks(toValue(params2))
        .settings(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']>[0]
  >,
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
        .balancePlatforms(toValue(params))
        .webhooks(toValue(params2))
        .settings(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.balancePlatforms>['webhooks']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.balancePlatforms>['webhooks']>['settings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdMutationOptions<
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

export function getBalancePlatformsIdTransferLimitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balancePlatforms',
    '/balancePlatforms/{id}/transferLimits',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalancePlatformsIdTransferLimitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>[0],
) {
  return {
    queryKey: computed(() => getBalancePlatformsIdTransferLimitsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balancePlatforms(toValue(params))
        .transferLimits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalancePlatformsIdTransferLimits<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalancePlatformsIdTransferLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBalancePlatformsIdTransferLimitsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balancePlatforms(toValue(params))
          .transferLimits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>) {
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
        .balancePlatforms(toValue(params))
        .transferLimits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBalancePlatformsIdTransferLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBalancePlatformsIdTransferLimitsMutationOptions<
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

export function getBalancePlatformsIdTransferLimitsTransferLimitIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0]
  >,
) {
  return [
    'balancePlatforms',
    '/balancePlatforms/{id}/transferLimits/{transferLimitId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBalancePlatformsIdTransferLimitsTransferLimitIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBalancePlatformsIdTransferLimitsTransferLimitIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .balancePlatforms(toValue(params))
        .transferLimits(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalancePlatformsIdTransferLimitsTransferLimitId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalancePlatformsIdTransferLimitsTransferLimitIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalancePlatformsIdTransferLimitsTransferLimitIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .balancePlatforms(toValue(params))
          .transferLimits(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0]
  >,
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
        .balancePlatforms(toValue(params))
        .transferLimits(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBalancePlatformsIdTransferLimitsTransferLimitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.balancePlatforms>['transferLimits']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.balancePlatforms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.balancePlatforms>['transferLimits']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBalancePlatformsIdTransferLimitsTransferLimitIdMutationOptions<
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

export function getMandatesQueryKey(options?: Parameters<typeof client.mandates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mandates', '/mandates', keyArgs] as const
}

export function getMandatesQueryOptions(options?: Parameters<typeof client.mandates.get>[0]) {
  return {
    queryKey: getMandatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mandates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMandates<
  TData = Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mandates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mandates.get>>, { error: null }>['data'],
          ReturnType<typeof getMandatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mandates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMandatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mandates.get({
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

export function getMandatesMandateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mandates>[0]>,
) {
  return ['mandates', '/mandates/{mandateId}', toValue(params)] as const
}

export function getMandatesMandateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mandates>[0]>,
  options?: Parameters<ReturnType<typeof client.mandates>['get']>[0],
) {
  return {
    queryKey: computed(() => getMandatesMandateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mandates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMandatesMandateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mandates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mandates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMandatesMandateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mandates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMandatesMandateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mandates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchMandatesMandateIdMutationKey() {
  return ['mandates', '/mandates/{mandateId}', 'PATCH'] as const
}

export function getPatchMandatesMandateIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mandates>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mandates>[0]>) {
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
      const { data, error } = await client.mandates(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMandatesMandateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mandates>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mandates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMandatesMandateIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.mandates>[0]>) {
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
      const { data, error } = await client.mandates(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMandatesMandateIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mandates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMandatesMandateIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
) {
  return [
    'paymentInstruments',
    '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
    toValue(params),
  ] as const
}

export function getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: Parameters<
    ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .paymentInstruments(toValue(params))
        .authorisedCardUsers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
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
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .paymentInstruments(toValue(params))
          .authorisedCardUsers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>) {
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
        .paymentInstruments(toValue(params))
        .authorisedCardUsers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>) {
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
        .paymentInstruments(toValue(params))
        .authorisedCardUsers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>) {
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
        .paymentInstruments(toValue(params))
        .authorisedCardUsers.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.paymentInstruments>['authorisedCardUsers']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentInstruments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersMutationOptions<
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

export function getScaAssociationsQueryKey(
  options: Parameters<typeof client.scaAssociations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scaAssociations', '/scaAssociations', keyArgs] as const
}

export function getScaAssociationsQueryOptions(
  options: Parameters<typeof client.scaAssociations.get>[0],
) {
  return {
    queryKey: getScaAssociationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scaAssociations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScaAssociations<
  TData = Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.scaAssociations.get>>, { error: null }>['data'],
          ReturnType<typeof getScaAssociationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.scaAssociations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScaAssociationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scaAssociations.get({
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

export function useDeleteScaAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScaAssociationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePatchScaAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.scaAssociations.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchScaAssociationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostScaDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.scaDevices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scaDevices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scaDevices.post>[0]
            options?: Parameters<typeof client.scaDevices.post>[1]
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
  const mutationDefaults = getPostScaDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.scaDevices>[0]>) {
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
      const { data, error } = await client.scaDevices(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScaDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scaDevices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScaDevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchScaDevicesDeviceIdMutationKey() {
  return ['scaDevices', '/scaDevices/{deviceId}', 'PATCH'] as const
}

export function getPatchScaDevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scaDevices>[0]>) {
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
      const { data, error } = await client.scaDevices(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchScaDevicesDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scaDevices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchScaDevicesDeviceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostScaDevicesDeviceIdScaAssociationsMutationKey() {
  return ['scaDevices', '/scaDevices/{deviceId}/scaAssociations', 'POST'] as const
}

export function getPostScaDevicesDeviceIdScaAssociationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scaDevices>[0]>) {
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
      const { data, error } = await client
        .scaDevices(toValue(params))
        .scaAssociations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScaDevicesDeviceIdScaAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaDevices>['scaAssociations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scaDevices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScaDevicesDeviceIdScaAssociationsMutationOptions<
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
