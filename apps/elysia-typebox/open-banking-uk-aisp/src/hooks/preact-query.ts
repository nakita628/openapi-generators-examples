import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAccountAccessConsentsKey() {
  return ['account-access-consents'] as const
}

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getBalancesKey() {
  return ['balances'] as const
}

export function getBeneficiariesKey() {
  return ['beneficiaries'] as const
}

export function getDirectDebitsKey() {
  return ['direct-debits'] as const
}

export function getOffersKey() {
  return ['offers'] as const
}

export function getPartyKey() {
  return ['party'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getScheduledPaymentsKey() {
  return ['scheduled-payments'] as const
}

export function getStandingOrdersKey() {
  return ['standing-orders'] as const
}

export function getStatementsKey() {
  return ['statements'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getPostAccountAccessConsentsMutationKey() {
  return ['account-access-consents', '/account-access-consents', 'POST'] as const
}

export function getPostAccountAccessConsentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-access-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-access-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['account-access-consents']['post']>[0]
      options: Parameters<(typeof client)['account-access-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountAccessConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['account-access-consents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountAccessConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-access-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account-access-consents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['account-access-consents']['post']>[0]
          options: Parameters<(typeof client)['account-access-consents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountAccessConsentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountAccessConsentsConsentIdQueryKey(
  params: Parameters<(typeof client)['account-access-consents']>[0],
) {
  return ['account-access-consents', '/account-access-consents/{ConsentId}', params] as const
}

export function getAccountAccessConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['account-access-consents']>[0],
  options: Parameters<ReturnType<(typeof client)['account-access-consents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountAccessConsentsConsentIdQueryKey>
  >({
    queryKey: getAccountAccessConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account-access-consents'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountAccessConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['account-access-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountAccessConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['account-access-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountAccessConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountAccessConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['account-access-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountAccessConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['account-access-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountAccessConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountAccessConsentsConsentIdMutationKey() {
  return ['account-access-consents', '/account-access-consents/{ConsentId}', 'DELETE'] as const
}

export function getDeleteAccountAccessConsentsConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['account-access-consents']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['account-access-consents']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['account-access-consents']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountAccessConsentsConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['account-access-consents'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountAccessConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['account-access-consents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['account-access-consents']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client)['account-access-consents']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountAccessConsentsConsentIdMutationOptions<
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

export function getAccountsQueryKey() {
  return ['accounts', '/accounts'] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountsAccountIdQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{AccountId}', params] as const
}

export function getAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['get']>[0],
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
    queryKey: getAccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountsAccountIdBalancesQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{AccountId}/balances', params] as const
}

export function getAccountsAccountIdBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['balances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdBalancesQueryKey>
  >({
    queryKey: getAccountsAccountIdBalancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .balances.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdBalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdBalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdBeneficiariesQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{AccountId}/beneficiaries', params] as const
}

export function getAccountsAccountIdBeneficiariesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['beneficiaries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdBeneficiariesQueryKey>
  >({
    queryKey: getAccountsAccountIdBeneficiariesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .beneficiaries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdBeneficiaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBeneficiariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['beneficiaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdBeneficiariesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdBeneficiaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBeneficiariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['beneficiaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdBeneficiariesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdDirectDebitsQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{AccountId}/direct-debits', params] as const
}

export function getAccountsAccountIdDirectDebitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['direct-debits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdDirectDebitsQueryKey>
  >({
    queryKey: getAccountsAccountIdDirectDebitsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['direct-debits'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdDirectDebits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdDirectDebitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['direct-debits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdDirectDebitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdDirectDebits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdDirectDebitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['direct-debits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdDirectDebitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdOffersQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{AccountId}/offers', params] as const
}

export function getAccountsAccountIdOffersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['offers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdOffersQueryKey>
  >({
    queryKey: getAccountsAccountIdOffersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .offers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdOffers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['offers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdOffersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdOffers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['offers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdOffersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdPartiesQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{AccountId}/parties', params] as const
}

export function getAccountsAccountIdPartiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['parties']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdPartiesQueryKey>
  >({
    queryKey: getAccountsAccountIdPartiesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .parties.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['parties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdPartiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['parties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdPartiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdPartyQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{AccountId}/party', params] as const
}

export function getAccountsAccountIdPartyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['party']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdPartyQueryKey>
  >({
    queryKey: getAccountsAccountIdPartyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .party.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdParty<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdPartyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['party']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdPartyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdParty<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdPartyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['party']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdPartyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdProductQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{AccountId}/product', params] as const
}

export function getAccountsAccountIdProductQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['product']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdProductQueryKey>
  >({
    queryKey: getAccountsAccountIdProductQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .product.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdProduct<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdProductQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['product']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdProductQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdProduct<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdProductQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['product']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdProductQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdScheduledPaymentsQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{AccountId}/scheduled-payments', params] as const
}

export function getAccountsAccountIdScheduledPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['scheduled-payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdScheduledPaymentsQueryKey>
  >({
    queryKey: getAccountsAccountIdScheduledPaymentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['scheduled-payments'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdScheduledPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdScheduledPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['scheduled-payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdScheduledPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdScheduledPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdScheduledPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['scheduled-payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdScheduledPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdStandingOrdersQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{AccountId}/standing-orders', params] as const
}

export function getAccountsAccountIdStandingOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['standing-orders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdStandingOrdersQueryKey>
  >({
    queryKey: getAccountsAccountIdStandingOrdersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['standing-orders'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdStandingOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdStandingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['standing-orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdStandingOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdStandingOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdStandingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['standing-orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdStandingOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdStatementsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['statements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AccountId}/statements', params, keyArgs] as const
}

export function getAccountsAccountIdStatementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['statements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdStatementsQueryKey>
  >({
    queryKey: getAccountsAccountIdStatementsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .statements.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdStatements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['statements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdStatementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdStatements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['statements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdStatementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdStatementsStatementIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
) {
  return ['accounts', '/accounts/{AccountId}/statements/{StatementId}', params, params2] as const
}

export function getAccountsAccountIdStatementsStatementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdStatementsStatementIdQueryKey>
  >({
    queryKey: getAccountsAccountIdStatementsStatementIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .statements(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdStatementsStatementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdStatementsStatementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdStatementsStatementIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdStatementsStatementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdStatementsStatementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdStatementsStatementIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdStatementsStatementIdFileQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
) {
  return [
    'accounts',
    '/accounts/{AccountId}/statements/{StatementId}/file',
    params,
    params2,
  ] as const
}

export function getAccountsAccountIdStatementsStatementIdFileQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdStatementsStatementIdFileQueryKey>
  >({
    queryKey: getAccountsAccountIdStatementsStatementIdFileQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .statements(params2)
        .file.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdStatementsStatementIdFile<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdStatementsStatementIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdStatementsStatementIdFileQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdStatementsStatementIdFile<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdStatementsStatementIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdStatementsStatementIdFileQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdStatementsStatementIdTransactionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
) {
  return [
    'accounts',
    '/accounts/{AccountId}/statements/{StatementId}/transactions',
    params,
    params2,
  ] as const
}

export function getAccountsAccountIdStatementsStatementIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdStatementsStatementIdTransactionsQueryKey>
  >({
    queryKey: getAccountsAccountIdStatementsStatementIdTransactionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .statements(params2)
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdStatementsStatementIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdStatementsStatementIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdStatementsStatementIdTransactionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdStatementsStatementIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['statements']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdStatementsStatementIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdStatementsStatementIdTransactionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdTransactionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AccountId}/transactions', params, keyArgs] as const
}

export function getAccountsAccountIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdTransactionsQueryKey>
  >({
    queryKey: getAccountsAccountIdTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBalancesQueryKey() {
  return ['balances', '/balances'] as const
}

export function getBalancesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.balances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balances.get>>['error'], null>,
>(options: Parameters<typeof client.balances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.balances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBalancesQueryKey>
  >({
    queryKey: getBalancesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.balances.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBalances<
  TData = Extract<Awaited<ReturnType<typeof client.balances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balances.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.balances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.balances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBalancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBalances<
  TData = Extract<Awaited<ReturnType<typeof client.balances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balances.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.balances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.balances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBalancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBeneficiariesQueryKey() {
  return ['beneficiaries', '/beneficiaries'] as const
}

export function getBeneficiariesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.beneficiaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.beneficiaries.get>>['error'], null>,
>(options: Parameters<typeof client.beneficiaries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.beneficiaries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBeneficiariesQueryKey>
  >({
    queryKey: getBeneficiariesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.beneficiaries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBeneficiaries<
  TData = Extract<Awaited<ReturnType<typeof client.beneficiaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.beneficiaries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.beneficiaries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBeneficiariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.beneficiaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBeneficiariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBeneficiaries<
  TData = Extract<Awaited<ReturnType<typeof client.beneficiaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.beneficiaries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.beneficiaries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBeneficiariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.beneficiaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBeneficiariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDirectDebitsQueryKey() {
  return ['direct-debits', '/direct-debits'] as const
}

export function getDirectDebitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['direct-debits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['direct-debits']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['direct-debits']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['direct-debits']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDirectDebitsQueryKey>
  >({
    queryKey: getDirectDebitsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['direct-debits'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDirectDebits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['direct-debits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['direct-debits']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['direct-debits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDirectDebitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['direct-debits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDirectDebitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDirectDebits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['direct-debits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['direct-debits']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['direct-debits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDirectDebitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['direct-debits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDirectDebitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOffersQueryKey() {
  return ['offers', '/offers'] as const
}

export function getOffersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.offers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.get>>['error'], null>,
>(options: Parameters<typeof client.offers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOffersQueryKey>
  >({
    queryKey: getOffersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOffers<
  TData = Extract<Awaited<ReturnType<typeof client.offers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOffers<
  TData = Extract<Awaited<ReturnType<typeof client.offers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPartyQueryKey() {
  return ['party', '/party'] as const
}

export function getPartyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.party.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.party.get>>['error'], null>,
>(options: Parameters<typeof client.party.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.party.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPartyQueryKey>
  >({
    queryKey: getPartyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.party.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useParty<
  TData = Extract<Awaited<ReturnType<typeof client.party.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.party.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.party.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPartyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.party.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPartyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseParty<
  TData = Extract<Awaited<ReturnType<typeof client.party.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.party.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.party.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPartyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.party.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPartyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProductsQueryKey() {
  return ['products', '/products'] as const
}

export function getProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(options: Parameters<typeof client.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsQueryKey>
  >({
    queryKey: getProductsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScheduledPaymentsQueryKey() {
  return ['scheduled-payments', '/scheduled-payments'] as const
}

export function getScheduledPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['scheduled-payments']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScheduledPaymentsQueryKey>
  >({
    queryKey: getScheduledPaymentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['scheduled-payments'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScheduledPayments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScheduledPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['scheduled-payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getScheduledPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScheduledPayments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScheduledPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['scheduled-payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getScheduledPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStandingOrdersQueryKey() {
  return ['standing-orders', '/standing-orders'] as const
}

export function getStandingOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['standing-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['standing-orders']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['standing-orders']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['standing-orders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStandingOrdersQueryKey>
  >({
    queryKey: getStandingOrdersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['standing-orders'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStandingOrders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['standing-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['standing-orders']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['standing-orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStandingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['standing-orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStandingOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStandingOrders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['standing-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['standing-orders']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['standing-orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStandingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['standing-orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStandingOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatementsQueryKey(options: Parameters<typeof client.statements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statements', '/statements', keyArgs] as const
}

export function getStatementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(options: Parameters<typeof client.statements.get>[0]) {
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
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatements<
  TData = Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatements<
  TData = Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTransactionsQueryKey(options: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function getTransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options: Parameters<typeof client.transactions.get>[0]) {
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
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
