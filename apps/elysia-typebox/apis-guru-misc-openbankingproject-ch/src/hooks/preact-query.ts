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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AccountsQueryKey(options: Parameters<typeof client.v1.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts', keyArgs] as const
}

export function getV1AccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(options: Parameters<typeof client.v1.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsQueryKey>
  >({
    queryKey: getV1AccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AccountsAccountIdQueryKey(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account-id}', params, keyArgs] as const
}

export function getV1AccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsAccountIdQueryKey>
  >({
    queryKey: getV1AccountsAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .accounts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdBalancesQueryKey(
  params: Parameters<typeof client.v1.accounts>[0],
) {
  return ['v1', '/v1/accounts/{account-id}/balances', params] as const
}

export function getV1AccountsAccountIdBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['balances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsAccountIdBalancesQueryKey>
  >({
    queryKey: getV1AccountsAccountIdBalancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .accounts(params)
        .balances.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountsAccountIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsAccountIdBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AccountsAccountIdBalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AccountsAccountIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsAccountIdBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AccountsAccountIdBalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdTransactionsQueryKey(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account-id}/transactions', params, keyArgs] as const
}

export function getV1AccountsAccountIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsAccountIdTransactionsQueryKey>
  >({
    queryKey: getV1AccountsAccountIdTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .accounts(params)
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountsAccountIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsAccountIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AccountsAccountIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AccountsAccountIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsAccountIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AccountsAccountIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdTransactionsTransactionIdQueryKey(
  params: Parameters<typeof client.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.accounts>['transactions']>[0],
) {
  return ['v1', '/v1/accounts/{account-id}/transactions/{transactionId}', params, params2] as const
}

export function getV1AccountsAccountIdTransactionsTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.accounts>['transactions']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsAccountIdTransactionsTransactionIdQueryKey>
  >({
    queryKey: getV1AccountsAccountIdTransactionsTransactionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .accounts(params)
        .transactions(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountsAccountIdTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.accounts>['transactions']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsAccountIdTransactionsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AccountsAccountIdTransactionsTransactionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AccountsAccountIdTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v1.accounts>['transactions']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsAccountIdTransactionsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AccountsAccountIdTransactionsTransactionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ConsentsMutationKey() {
  return ['v1', '/v1/consents', 'POST'] as const
}

export function getPostV1ConsentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.consents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.consents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.consents.post>[0]
      options: Parameters<typeof client.v1.consents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.consents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Consents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.consents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.consents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.consents.post>[0]
          options: Parameters<typeof client.v1.consents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConsentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConsentsConsentIdQueryKey(params: Parameters<typeof client.v1.consents>[0]) {
  return ['v1', '/v1/consents/{consentId}', params] as const
}

export function getV1ConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: Parameters<ReturnType<typeof client.v1.consents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConsentsConsentIdQueryKey>
  >({
    queryKey: getV1ConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .consents(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.consents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1ConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.consents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1ConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1ConsentsConsentIdMutationKey() {
  return ['v1', '/v1/consents/{consentId}', 'DELETE'] as const
}

export function getDeleteV1ConsentsConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.consents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.consents>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.consents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConsentsConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.consents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.consents>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.consents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ConsentsConsentIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1ConsentsConsentIdAuthorisationsQueryKey(
  params: Parameters<typeof client.v1.consents>[0],
) {
  return ['v1', '/v1/consents/{consentId}/authorisations', params] as const
}

export function getV1ConsentsConsentIdAuthorisationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConsentsConsentIdAuthorisationsQueryKey>
  >({
    queryKey: getV1ConsentsConsentIdAuthorisationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .consents(params)
        .authorisations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConsentsConsentIdAuthorisations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConsentsConsentIdAuthorisationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1ConsentsConsentIdAuthorisationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConsentsConsentIdAuthorisations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConsentsConsentIdAuthorisationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1ConsentsConsentIdAuthorisationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ConsentsConsentIdAuthorisationsMutationKey() {
  return ['v1', '/v1/consents/{consentId}/authorisations', 'POST'] as const
}

export function getPostV1ConsentsConsentIdAuthorisationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.consents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[0]
      options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConsentsConsentIdAuthorisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.consents(params).authorisations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConsentsConsentIdAuthorisations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[0]
          options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConsentsConsentIdAuthorisationsMutationOptions<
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

export function getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryKey(
  params: Parameters<typeof client.v1.consents>[0],
  params2: Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0],
) {
  return [
    'v1',
    '/v1/consents/{consentId}/authorisations/{authorisationId}',
    params,
    params2,
  ] as const
}

export function getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  params2: Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryKey>
  >({
    queryKey: getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .consents(params)
        .authorisations(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConsentsConsentIdAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  params2: Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConsentsConsentIdAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  params2: Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ConsentsConsentIdAuthorisationsAuthorisationIdMutationKey() {
  return ['v1', '/v1/consents/{consentId}/authorisations/{authorisationId}', 'PUT'] as const
}

export function getPutV1ConsentsConsentIdAuthorisationsAuthorisationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.consents>[0],
  params2: Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ConsentsConsentIdAuthorisationsAuthorisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .consents(params)
        .authorisations(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ConsentsConsentIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.consents>[0],
  params2: Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ConsentsConsentIdAuthorisationsAuthorisationIdMutationOptions<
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

export function getV1ConsentsConsentIdStatusQueryKey(
  params: Parameters<typeof client.v1.consents>[0],
) {
  return ['v1', '/v1/consents/{consentId}/status', params] as const
}

export function getV1ConsentsConsentIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: Parameters<ReturnType<typeof client.v1.consents>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConsentsConsentIdStatusQueryKey>
  >({
    queryKey: getV1ConsentsConsentIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .consents(params)
        .status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConsentsConsentIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConsentsConsentIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.consents>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1ConsentsConsentIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConsentsConsentIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.consents>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConsentsConsentIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.consents>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1ConsentsConsentIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1FundsConfirmationsMutationKey() {
  return ['v1', '/v1/funds-confirmations', 'POST'] as const
}

export function getPostV1FundsConfirmationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['funds-confirmations']['post']>[0]
      options: Parameters<(typeof client.v1)['funds-confirmations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FundsConfirmationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['funds-confirmations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FundsConfirmations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['funds-confirmations']['post']>[0]
          options: Parameters<(typeof client.v1)['funds-confirmations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FundsConfirmationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SigningBasketsMutationKey() {
  return ['v1', '/v1/signing-baskets', 'POST'] as const
}

export function getPostV1SigningBasketsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['signing-baskets']['post']>[0]
      options: Parameters<(typeof client.v1)['signing-baskets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SigningBasketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['signing-baskets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SigningBaskets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['signing-baskets']['post']>[0]
          options: Parameters<(typeof client.v1)['signing-baskets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SigningBasketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SigningBasketsBasketIdQueryKey(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
) {
  return ['v1', '/v1/signing-baskets/{basketId}', params] as const
}

export function getV1SigningBasketsBasketIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SigningBasketsBasketIdQueryKey>
  >({
    queryKey: getV1SigningBasketsBasketIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['signing-baskets'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SigningBasketsBasketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SigningBasketsBasketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1SigningBasketsBasketIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SigningBasketsBasketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SigningBasketsBasketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1SigningBasketsBasketIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1SigningBasketsBasketIdMutationKey() {
  return ['v1', '/v1/signing-baskets/{basketId}', 'DELETE'] as const
}

export function getDeleteV1SigningBasketsBasketIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['signing-baskets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SigningBasketsBasketIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['signing-baskets'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SigningBasketsBasketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1SigningBasketsBasketIdMutationOptions<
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

export function getV1SigningBasketsBasketIdAuthorisationsQueryKey(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
) {
  return ['v1', '/v1/signing-baskets/{basketId}/authorisations', params] as const
}

export function getV1SigningBasketsBasketIdAuthorisationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: Parameters<
    ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SigningBasketsBasketIdAuthorisationsQueryKey>
  >({
    queryKey: getV1SigningBasketsBasketIdAuthorisationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['signing-baskets'](params).authorisations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SigningBasketsBasketIdAuthorisations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SigningBasketsBasketIdAuthorisationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1SigningBasketsBasketIdAuthorisationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SigningBasketsBasketIdAuthorisations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SigningBasketsBasketIdAuthorisationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1SigningBasketsBasketIdAuthorisationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1SigningBasketsBasketIdAuthorisationsMutationKey() {
  return ['v1', '/v1/signing-baskets/{basketId}/authorisations', 'POST'] as const
}

export function getPostV1SigningBasketsBasketIdAuthorisationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['signing-baskets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SigningBasketsBasketIdAuthorisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['signing-baskets'](params).authorisations.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SigningBasketsBasketIdAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SigningBasketsBasketIdAuthorisationsMutationOptions<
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

export function getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryKey(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0],
) {
  return [
    'v1',
    '/v1/signing-baskets/{basketId}/authorisations/{authorisationId}',
    params,
    params2,
  ] as const
}

export function getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryKey>
  >({
    queryKey: getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['signing-baskets'](params)
        .authorisations(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SigningBasketsBasketIdAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SigningBasketsBasketIdAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1SigningBasketsBasketIdAuthorisationsAuthorisationIdMutationKey() {
  return ['v1', '/v1/signing-baskets/{basketId}/authorisations/{authorisationId}', 'PUT'] as const
}

export function getPutV1SigningBasketsBasketIdAuthorisationsAuthorisationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SigningBasketsBasketIdAuthorisationsAuthorisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['signing-baskets'](params)
        .authorisations(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SigningBasketsBasketIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1SigningBasketsBasketIdAuthorisationsAuthorisationIdMutationOptions<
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

export function getV1SigningBasketsBasketIdStatusQueryKey(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
) {
  return ['v1', '/v1/signing-baskets/{basketId}/status', params] as const
}

export function getV1SigningBasketsBasketIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SigningBasketsBasketIdStatusQueryKey>
  >({
    queryKey: getV1SigningBasketsBasketIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['signing-baskets'](params).status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SigningBasketsBasketIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SigningBasketsBasketIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1SigningBasketsBasketIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SigningBasketsBasketIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['signing-baskets']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SigningBasketsBasketIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1SigningBasketsBasketIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PaymentServicePaymentProductMutationKey() {
  return ['v1', '/v1/{payment-service}/{payment-product}', 'POST'] as const
}

export function getPostV1PaymentServicePaymentProductMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0], params2: Parameters<ReturnType<typeof client.v1>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentServicePaymentProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentServicePaymentProduct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PaymentServicePaymentProductMutationOptions<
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

export function getV1PaymentServicePaymentProductPaymentIdQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdQueryKey>
  >({
    queryKey: getV1PaymentServicePaymentProductPaymentIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentServicePaymentProductPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentServicePaymentProductPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1PaymentServicePaymentProductPaymentIdMutationKey() {
  return ['v1', '/v1/{payment-service}/{payment-product}/{paymentId}', 'DELETE'] as const
}

export function getDeleteV1PaymentServicePaymentProductPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PaymentServicePaymentProductPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params)(params2)(params3).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PaymentServicePaymentProductPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PaymentServicePaymentProductPaymentIdMutationOptions<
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

export function getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations',
    params,
    params2,
    params3,
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryKey>
  >({
    queryKey: getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)(params2)(params3)
        .authorisations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentServicePaymentProductPaymentIdAuthorisations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentServicePaymentProductPaymentIdAuthorisations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PaymentServicePaymentProductPaymentIdAuthorisationsMutationKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations',
    'POST',
  ] as const
}

export function getPostV1PaymentServicePaymentProductPaymentIdAuthorisationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentServicePaymentProductPaymentIdAuthorisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)(params2)(params3)
        .authorisations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentServicePaymentProductPaymentIdAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1PaymentServicePaymentProductPaymentIdAuthorisationsMutationOptions<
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

export function getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations/{authorisationId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryKey
    >
  >({
    queryKey: getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)(params2)(params3)
        .authorisations(params4)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdMutationKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations/{authorisationId}',
    'PUT',
  ] as const
}

export function getPutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)(params2)(params3)
        .authorisations(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
            >['put']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdMutationOptions<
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

export function getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations',
    params,
    params2,
    params3,
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryKey>
  >({
    queryKey: getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)(params2)(params3)
        ['cancellation-authorisations'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1>>
              >['cancellation-authorisations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1>>
              >['cancellation-authorisations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsMutationKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations',
    'POST',
  ] as const
}

export function getPostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1>>
          >['cancellation-authorisations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)(params2)(params3)
        ['cancellation-authorisations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1>>
              >['cancellation-authorisations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1>>
            >['cancellation-authorisations']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1>>
            >['cancellation-authorisations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsMutationOptions<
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

export function getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
  >[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations/{authorisationId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryKey
    >
  >({
    queryKey:
      getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)(params2)(params3)
        ['cancellation-authorisations'](params4)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdMutationKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations/{authorisationId}',
    'PUT',
  ] as const
}

export function getPutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)(params2)(params3)
        ['cancellation-authorisations'](params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
            >['put']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdMutationOptions<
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

export function getV1PaymentServicePaymentProductPaymentIdStatusQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/status',
    params,
    params2,
    params3,
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdStatusQueryKey>
  >({
    queryKey: getV1PaymentServicePaymentProductPaymentIdStatusQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)(params2)(params3)
        .status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentServicePaymentProductPaymentIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentServicePaymentProductPaymentIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1>>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PaymentServicePaymentProductPaymentIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
