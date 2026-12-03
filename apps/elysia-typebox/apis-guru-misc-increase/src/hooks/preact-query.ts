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

export function getAccountNumbersKey() {
  return ['account_numbers'] as const
}

export function getAccountStatementsKey() {
  return ['account_statements'] as const
}

export function getAccountTransfersKey() {
  return ['account_transfers'] as const
}

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAchPrenotificationsKey() {
  return ['ach_prenotifications'] as const
}

export function getAchTransfersKey() {
  return ['ach_transfers'] as const
}

export function getCardDisputesKey() {
  return ['card_disputes'] as const
}

export function getCardProfilesKey() {
  return ['card_profiles'] as const
}

export function getCardsKey() {
  return ['cards'] as const
}

export function getCheckDepositsKey() {
  return ['check_deposits'] as const
}

export function getCheckTransfersKey() {
  return ['check_transfers'] as const
}

export function getDeclinedTransactionsKey() {
  return ['declined_transactions'] as const
}

export function getDigitalWalletTokensKey() {
  return ['digital_wallet_tokens'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getEntitiesKey() {
  return ['entities'] as const
}

export function getEventSubscriptionsKey() {
  return ['event_subscriptions'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getExternalAccountsKey() {
  return ['external_accounts'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getInboundAchTransferReturnsKey() {
  return ['inbound_ach_transfer_returns'] as const
}

export function getInboundWireDrawdownRequestsKey() {
  return ['inbound_wire_drawdown_requests'] as const
}

export function getLimitsKey() {
  return ['limits'] as const
}

export function getOauthConnectionsKey() {
  return ['oauth_connections'] as const
}

export function getPendingTransactionsKey() {
  return ['pending_transactions'] as const
}

export function getRealTimeDecisionsKey() {
  return ['real_time_decisions'] as const
}

export function getRoutingNumbersKey() {
  return ['routing_numbers'] as const
}

export function getSimulationsKey() {
  return ['simulations'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getWireDrawdownRequestsKey() {
  return ['wire_drawdown_requests'] as const
}

export function getWireTransfersKey() {
  return ['wire_transfers'] as const
}

export function getAccountNumbersQueryKey(
  options?: Parameters<typeof client.account_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_numbers', '/account_numbers', keyArgs] as const
}

export function getAccountNumbersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_numbers.get>>['error'], null>,
>(options?: Parameters<typeof client.account_numbers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account_numbers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumbersQueryKey>
  >({
    queryKey: getAccountNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account_numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.account_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account_numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.account_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account_numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountNumbersMutationKey() {
  return ['account_numbers', '/account_numbers', 'POST'] as const
}

export function getPostAccountNumbersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account_numbers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account_numbers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account_numbers.post>[0]
      options?: Parameters<typeof client.account_numbers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.account_numbers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account_numbers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account_numbers.post>[0]
          options?: Parameters<typeof client.account_numbers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountNumbersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountNumbersAccountNumberIdQueryKey(
  params: Parameters<typeof client.account_numbers>[0],
) {
  return ['account_numbers', '/account_numbers/{account_number_id}', params] as const
}

export function getAccountNumbersAccountNumberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_numbers>[0],
  options?: Parameters<ReturnType<typeof client.account_numbers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNumbersAccountNumberIdQueryKey>
  >({
    queryKey: getAccountNumbersAccountNumberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .account_numbers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountNumbersAccountNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_numbers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountNumbersAccountNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_numbers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountNumbersAccountNumberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountNumbersAccountNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_numbers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountNumbersAccountNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_numbers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountNumbersAccountNumberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchAccountNumbersAccountNumberIdMutationKey() {
  return ['account_numbers', '/account_numbers/{account_number_id}', 'PATCH'] as const
}

export function getPatchAccountNumbersAccountNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account_numbers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_numbers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account_numbers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.account_numbers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountNumbersAccountNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_numbers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountNumbersAccountNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account_numbers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_numbers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account_numbers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.account_numbers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountNumbersAccountNumberIdMutationOptions<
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

export function getAccountStatementsQueryKey(
  options?: Parameters<typeof client.account_statements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_statements', '/account_statements', keyArgs] as const
}

export function getAccountStatementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account_statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_statements.get>>['error'], null>,
>(options?: Parameters<typeof client.account_statements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account_statements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountStatementsQueryKey>
  >({
    queryKey: getAccountStatementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account_statements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.account_statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_statements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account_statements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account_statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountStatementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.account_statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_statements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account_statements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account_statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountStatementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountStatementsAccountStatementIdQueryKey(
  params: Parameters<typeof client.account_statements>[0],
) {
  return ['account_statements', '/account_statements/{account_statement_id}', params] as const
}

export function getAccountStatementsAccountStatementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_statements>[0],
  options?: Parameters<ReturnType<typeof client.account_statements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountStatementsAccountStatementIdQueryKey>
  >({
    queryKey: getAccountStatementsAccountStatementIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .account_statements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountStatementsAccountStatementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_statements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountStatementsAccountStatementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_statements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountStatementsAccountStatementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountStatementsAccountStatementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_statements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountStatementsAccountStatementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_statements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountStatementsAccountStatementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountTransfersQueryKey(
  options?: Parameters<typeof client.account_transfers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_transfers', '/account_transfers', keyArgs] as const
}

export function getAccountTransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account_transfers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_transfers.get>>['error'], null>,
>(options?: Parameters<typeof client.account_transfers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account_transfers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountTransfersQueryKey>
  >({
    queryKey: getAccountTransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account_transfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountTransfers<
  TData = Extract<
    Awaited<ReturnType<typeof client.account_transfers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account_transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account_transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountTransfers<
  TData = Extract<
    Awaited<ReturnType<typeof client.account_transfers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account_transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account_transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountTransfersMutationKey() {
  return ['account_transfers', '/account_transfers', 'POST'] as const
}

export function getPostAccountTransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account_transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account_transfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account_transfers.post>[0]
      options?: Parameters<typeof client.account_transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.account_transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account_transfers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account_transfers.post>[0]
          options?: Parameters<typeof client.account_transfers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountTransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountTransfersAccountTransferIdQueryKey(
  params: Parameters<typeof client.account_transfers>[0],
) {
  return ['account_transfers', '/account_transfers/{account_transfer_id}', params] as const
}

export function getAccountTransfersAccountTransferIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_transfers>[0],
  options?: Parameters<ReturnType<typeof client.account_transfers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountTransfersAccountTransferIdQueryKey>
  >({
    queryKey: getAccountTransfersAccountTransferIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .account_transfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountTransfersAccountTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_transfers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTransfersAccountTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountTransfersAccountTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountTransfersAccountTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_transfers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTransfersAccountTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountTransfersAccountTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountTransfersAccountTransferIdApproveMutationKey() {
  return ['account_transfers', '/account_transfers/{account_transfer_id}/approve', 'POST'] as const
}

export function getPostAccountTransfersAccountTransferIdApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_transfers>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account_transfers>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account_transfers>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountTransfersAccountTransferIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_transfers(params).approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountTransfersAccountTransferIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_transfers>['approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account_transfers>['approve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account_transfers>['approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountTransfersAccountTransferIdApproveMutationOptions<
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

export function getPostAccountTransfersAccountTransferIdCancelMutationKey() {
  return ['account_transfers', '/account_transfers/{account_transfer_id}/cancel', 'POST'] as const
}

export function getPostAccountTransfersAccountTransferIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_transfers>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account_transfers>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account_transfers>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountTransfersAccountTransferIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_transfers(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountTransfersAccountTransferIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_transfers>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account_transfers>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account_transfers>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountTransfersAccountTransferIdCancelMutationOptions<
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

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.post>[0]
          options?: Parameters<typeof client.accounts.post>[1]
        },
        TOnMutateResult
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

export function getAccountsAccountIdQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{account_id}', params] as const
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
    queryKey: getAccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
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
  options?: {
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
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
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
  options?: {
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
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{account_id}', 'PATCH'] as const
}

export function getPatchAccountsAccountIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsAccountIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdCloseMutationKey() {
  return ['accounts', '/accounts/{account_id}/close', 'POST'] as const
}

export function getPostAccountsAccountIdCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['close']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['close']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['close']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).close.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdClose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['close']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounts>['close']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['close']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdCloseMutationOptions<TError, TOnMutateResult>(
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

export function getAchPrenotificationsQueryKey(
  options?: Parameters<typeof client.ach_prenotifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ach_prenotifications', '/ach_prenotifications', keyArgs] as const
}

export function getAchPrenotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ach_prenotifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ach_prenotifications.get>>['error'], null>,
>(options?: Parameters<typeof client.ach_prenotifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ach_prenotifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAchPrenotificationsQueryKey>
  >({
    queryKey: getAchPrenotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ach_prenotifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAchPrenotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.ach_prenotifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ach_prenotifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ach_prenotifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAchPrenotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ach_prenotifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAchPrenotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAchPrenotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.ach_prenotifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ach_prenotifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ach_prenotifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAchPrenotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ach_prenotifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAchPrenotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAchPrenotificationsMutationKey() {
  return ['ach_prenotifications', '/ach_prenotifications', 'POST'] as const
}

export function getPostAchPrenotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ach_prenotifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ach_prenotifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ach_prenotifications.post>[0]
      options?: Parameters<typeof client.ach_prenotifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAchPrenotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ach_prenotifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAchPrenotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.ach_prenotifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ach_prenotifications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ach_prenotifications.post>[0]
          options?: Parameters<typeof client.ach_prenotifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAchPrenotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAchPrenotificationsAchPrenotificationIdQueryKey(
  params: Parameters<typeof client.ach_prenotifications>[0],
) {
  return ['ach_prenotifications', '/ach_prenotifications/{ach_prenotification_id}', params] as const
}

export function getAchPrenotificationsAchPrenotificationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_prenotifications>[0],
  options?: Parameters<ReturnType<typeof client.ach_prenotifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAchPrenotificationsAchPrenotificationIdQueryKey>
  >({
    queryKey: getAchPrenotificationsAchPrenotificationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ach_prenotifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAchPrenotificationsAchPrenotificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_prenotifications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAchPrenotificationsAchPrenotificationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ach_prenotifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAchPrenotificationsAchPrenotificationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAchPrenotificationsAchPrenotificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_prenotifications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAchPrenotificationsAchPrenotificationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ach_prenotifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAchPrenotificationsAchPrenotificationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAchTransfersQueryKey(options?: Parameters<typeof client.ach_transfers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ach_transfers', '/ach_transfers', keyArgs] as const
}

export function getAchTransfersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ach_transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ach_transfers.get>>['error'], null>,
>(options?: Parameters<typeof client.ach_transfers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ach_transfers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAchTransfersQueryKey>
  >({
    queryKey: getAchTransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ach_transfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAchTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.ach_transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ach_transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ach_transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAchTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ach_transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAchTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAchTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.ach_transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ach_transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ach_transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAchTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ach_transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAchTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAchTransfersMutationKey() {
  return ['ach_transfers', '/ach_transfers', 'POST'] as const
}

export function getPostAchTransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ach_transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ach_transfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ach_transfers.post>[0]
      options?: Parameters<typeof client.ach_transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAchTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ach_transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAchTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.ach_transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ach_transfers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ach_transfers.post>[0]
          options?: Parameters<typeof client.ach_transfers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAchTransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAchTransfersAchTransferIdQueryKey(
  params: Parameters<typeof client.ach_transfers>[0],
) {
  return ['ach_transfers', '/ach_transfers/{ach_transfer_id}', params] as const
}

export function getAchTransfersAchTransferIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_transfers>[0],
  options?: Parameters<ReturnType<typeof client.ach_transfers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAchTransfersAchTransferIdQueryKey>
  >({
    queryKey: getAchTransfersAchTransferIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ach_transfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAchTransfersAchTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_transfers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAchTransfersAchTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ach_transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAchTransfersAchTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAchTransfersAchTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_transfers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAchTransfersAchTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ach_transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAchTransfersAchTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAchTransfersAchTransferIdApproveMutationKey() {
  return ['ach_transfers', '/ach_transfers/{ach_transfer_id}/approve', 'POST'] as const
}

export function getPostAchTransfersAchTransferIdApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ach_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ach_transfers>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ach_transfers>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAchTransfersAchTransferIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ach_transfers(params).approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAchTransfersAchTransferIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ach_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ach_transfers>['approve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ach_transfers>['approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAchTransfersAchTransferIdApproveMutationOptions<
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

export function getPostAchTransfersAchTransferIdCancelMutationKey() {
  return ['ach_transfers', '/ach_transfers/{ach_transfer_id}/cancel', 'POST'] as const
}

export function getPostAchTransfersAchTransferIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ach_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ach_transfers>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ach_transfers>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAchTransfersAchTransferIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ach_transfers(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAchTransfersAchTransferIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ach_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ach_transfers>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ach_transfers>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAchTransfersAchTransferIdCancelMutationOptions<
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

export function getCardDisputesQueryKey(options?: Parameters<typeof client.card_disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['card_disputes', '/card_disputes', keyArgs] as const
}

export function getCardDisputesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.card_disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.card_disputes.get>>['error'], null>,
>(options?: Parameters<typeof client.card_disputes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.card_disputes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardDisputesQueryKey>
  >({
    queryKey: getCardDisputesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.card_disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCardDisputes<
  TData = Extract<Awaited<ReturnType<typeof client.card_disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.card_disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.card_disputes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCardDisputesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.card_disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCardDisputesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCardDisputes<
  TData = Extract<Awaited<ReturnType<typeof client.card_disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.card_disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.card_disputes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCardDisputesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.card_disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCardDisputesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCardDisputesMutationKey() {
  return ['card_disputes', '/card_disputes', 'POST'] as const
}

export function getPostCardDisputesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.card_disputes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.card_disputes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.card_disputes.post>[0]
      options?: Parameters<typeof client.card_disputes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardDisputesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.card_disputes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardDisputes<
  TError = Exclude<Awaited<ReturnType<typeof client.card_disputes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.card_disputes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.card_disputes.post>[0]
          options?: Parameters<typeof client.card_disputes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardDisputesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardDisputesCardDisputeIdQueryKey(
  params: Parameters<typeof client.card_disputes>[0],
) {
  return ['card_disputes', '/card_disputes/{card_dispute_id}', params] as const
}

export function getCardDisputesCardDisputeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.card_disputes>[0],
  options?: Parameters<ReturnType<typeof client.card_disputes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardDisputesCardDisputeIdQueryKey>
  >({
    queryKey: getCardDisputesCardDisputeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .card_disputes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardDisputesCardDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.card_disputes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardDisputesCardDisputeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.card_disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCardDisputesCardDisputeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardDisputesCardDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.card_disputes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardDisputesCardDisputeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.card_disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCardDisputesCardDisputeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCardProfilesQueryKey(options?: Parameters<typeof client.card_profiles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['card_profiles', '/card_profiles', keyArgs] as const
}

export function getCardProfilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.card_profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.card_profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.card_profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.card_profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardProfilesQueryKey>
  >({
    queryKey: getCardProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.card_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCardProfiles<
  TData = Extract<Awaited<ReturnType<typeof client.card_profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.card_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.card_profiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCardProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.card_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCardProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCardProfiles<
  TData = Extract<Awaited<ReturnType<typeof client.card_profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.card_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.card_profiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCardProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.card_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCardProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCardProfilesMutationKey() {
  return ['card_profiles', '/card_profiles', 'POST'] as const
}

export function getPostCardProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.card_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.card_profiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.card_profiles.post>[0]
      options?: Parameters<typeof client.card_profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.card_profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.card_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.card_profiles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.card_profiles.post>[0]
          options?: Parameters<typeof client.card_profiles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardProfilesCardProfileIdQueryKey(
  params: Parameters<typeof client.card_profiles>[0],
) {
  return ['card_profiles', '/card_profiles/{card_profile_id}', params] as const
}

export function getCardProfilesCardProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.card_profiles>[0],
  options?: Parameters<ReturnType<typeof client.card_profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardProfilesCardProfileIdQueryKey>
  >({
    queryKey: getCardProfilesCardProfileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .card_profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardProfilesCardProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.card_profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardProfilesCardProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.card_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCardProfilesCardProfileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCardProfilesCardProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.card_profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardProfilesCardProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.card_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCardProfilesCardProfileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCardsQueryKey(options?: Parameters<typeof client.cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards', keyArgs] as const
}

export function getCardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(options?: Parameters<typeof client.cards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardsQueryKey>
  >({
    queryKey: getCardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCards<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCards<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCardsMutationKey() {
  return ['cards', '/cards', 'POST'] as const
}

export function getPostCardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cards.post>[0]
      options?: Parameters<typeof client.cards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCards<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cards.post>[0]
          options?: Parameters<typeof client.cards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardsCardIdQueryKey(params: Parameters<typeof client.cards>[0]) {
  return ['cards', '/cards/{card_id}', params] as const
}

export function getCardsCardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardsCardIdQueryKey>
  >({
    queryKey: getCardsCardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCardsCardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCardsCardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchCardsCardIdMutationKey() {
  return ['cards', '/cards/{card_id}', 'PATCH'] as const
}

export function getPatchCardsCardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cards>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cards>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.cards>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCardsCardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cards(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cards>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.cards>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCardsCardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCardsCardIdDetailsQueryKey(params: Parameters<typeof client.cards>[0]) {
  return ['cards', '/cards/{card_id}/details', params] as const
}

export function getCardsCardIdDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCardsCardIdDetailsQueryKey>
  >({
    queryKey: getCardsCardIdDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsCardIdDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsCardIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCardsCardIdDetailsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCardsCardIdDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsCardIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCardsCardIdDetailsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCheckDepositsQueryKey(
  options?: Parameters<typeof client.check_deposits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['check_deposits', '/check_deposits', keyArgs] as const
}

export function getCheckDepositsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.check_deposits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.check_deposits.get>>['error'], null>,
>(options?: Parameters<typeof client.check_deposits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.check_deposits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCheckDepositsQueryKey>
  >({
    queryKey: getCheckDepositsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.check_deposits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCheckDeposits<
  TData = Extract<Awaited<ReturnType<typeof client.check_deposits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.check_deposits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.check_deposits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCheckDepositsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.check_deposits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCheckDepositsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCheckDeposits<
  TData = Extract<Awaited<ReturnType<typeof client.check_deposits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.check_deposits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.check_deposits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCheckDepositsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.check_deposits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCheckDepositsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCheckDepositsMutationKey() {
  return ['check_deposits', '/check_deposits', 'POST'] as const
}

export function getPostCheckDepositsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.check_deposits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.check_deposits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.check_deposits.post>[0]
      options?: Parameters<typeof client.check_deposits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckDepositsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check_deposits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckDeposits<
  TError = Exclude<Awaited<ReturnType<typeof client.check_deposits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.check_deposits.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.check_deposits.post>[0]
          options?: Parameters<typeof client.check_deposits.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCheckDepositsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCheckDepositsCheckDepositIdQueryKey(
  params: Parameters<typeof client.check_deposits>[0],
) {
  return ['check_deposits', '/check_deposits/{check_deposit_id}', params] as const
}

export function getCheckDepositsCheckDepositIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_deposits>[0],
  options?: Parameters<ReturnType<typeof client.check_deposits>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCheckDepositsCheckDepositIdQueryKey>
  >({
    queryKey: getCheckDepositsCheckDepositIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .check_deposits(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCheckDepositsCheckDepositId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_deposits>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCheckDepositsCheckDepositIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.check_deposits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCheckDepositsCheckDepositIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCheckDepositsCheckDepositId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_deposits>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCheckDepositsCheckDepositIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.check_deposits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCheckDepositsCheckDepositIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCheckTransfersQueryKey(
  options?: Parameters<typeof client.check_transfers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['check_transfers', '/check_transfers', keyArgs] as const
}

export function getCheckTransfersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.check_transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.check_transfers.get>>['error'], null>,
>(options?: Parameters<typeof client.check_transfers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.check_transfers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCheckTransfersQueryKey>
  >({
    queryKey: getCheckTransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.check_transfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCheckTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.check_transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.check_transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.check_transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCheckTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.check_transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCheckTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCheckTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.check_transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.check_transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.check_transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCheckTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.check_transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCheckTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCheckTransfersMutationKey() {
  return ['check_transfers', '/check_transfers', 'POST'] as const
}

export function getPostCheckTransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.check_transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.check_transfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.check_transfers.post>[0]
      options?: Parameters<typeof client.check_transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check_transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.check_transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.check_transfers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.check_transfers.post>[0]
          options?: Parameters<typeof client.check_transfers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCheckTransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCheckTransfersCheckTransferIdQueryKey(
  params: Parameters<typeof client.check_transfers>[0],
) {
  return ['check_transfers', '/check_transfers/{check_transfer_id}', params] as const
}

export function getCheckTransfersCheckTransferIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: Parameters<ReturnType<typeof client.check_transfers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCheckTransfersCheckTransferIdQueryKey>
  >({
    queryKey: getCheckTransfersCheckTransferIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .check_transfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCheckTransfersCheckTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCheckTransfersCheckTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.check_transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCheckTransfersCheckTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCheckTransfersCheckTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCheckTransfersCheckTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.check_transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCheckTransfersCheckTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCheckTransfersCheckTransferIdApproveMutationKey() {
  return ['check_transfers', '/check_transfers/{check_transfer_id}/approve', 'POST'] as const
}

export function getPostCheckTransfersCheckTransferIdApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.check_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.check_transfers>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.check_transfers>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.check_transfers>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckTransfersCheckTransferIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check_transfers(params).approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckTransfersCheckTransferIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.check_transfers>['approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.check_transfers>['approve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.check_transfers>['approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCheckTransfersCheckTransferIdApproveMutationOptions<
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

export function getPostCheckTransfersCheckTransferIdCancelMutationKey() {
  return ['check_transfers', '/check_transfers/{check_transfer_id}/cancel', 'POST'] as const
}

export function getPostCheckTransfersCheckTransferIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.check_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.check_transfers>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.check_transfers>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.check_transfers>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckTransfersCheckTransferIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check_transfers(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckTransfersCheckTransferIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.check_transfers>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.check_transfers>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.check_transfers>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCheckTransfersCheckTransferIdCancelMutationOptions<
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

export function getPostCheckTransfersCheckTransferIdStopPaymentMutationKey() {
  return ['check_transfers', '/check_transfers/{check_transfer_id}/stop_payment', 'POST'] as const
}

export function getPostCheckTransfersCheckTransferIdStopPaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['stop_payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.check_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.check_transfers>['stop_payment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.check_transfers>['stop_payment']['post']>[0]
      options?: Parameters<ReturnType<typeof client.check_transfers>['stop_payment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckTransfersCheckTransferIdStopPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check_transfers(params).stop_payment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckTransfersCheckTransferIdStopPayment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['stop_payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.check_transfers>['stop_payment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.check_transfers>['stop_payment']['post']>[0]
          options?: Parameters<ReturnType<typeof client.check_transfers>['stop_payment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCheckTransfersCheckTransferIdStopPaymentMutationOptions<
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

export function getDeclinedTransactionsQueryKey(
  options?: Parameters<typeof client.declined_transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['declined_transactions', '/declined_transactions', keyArgs] as const
}

export function getDeclinedTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.declined_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.declined_transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.declined_transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.declined_transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeclinedTransactionsQueryKey>
  >({
    queryKey: getDeclinedTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.declined_transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeclinedTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.declined_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.declined_transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.declined_transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeclinedTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.declined_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeclinedTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeclinedTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.declined_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.declined_transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.declined_transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeclinedTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.declined_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeclinedTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeclinedTransactionsDeclinedTransactionIdQueryKey(
  params: Parameters<typeof client.declined_transactions>[0],
) {
  return [
    'declined_transactions',
    '/declined_transactions/{declined_transaction_id}',
    params,
  ] as const
}

export function getDeclinedTransactionsDeclinedTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.declined_transactions>[0],
  options?: Parameters<ReturnType<typeof client.declined_transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeclinedTransactionsDeclinedTransactionIdQueryKey>
  >({
    queryKey: getDeclinedTransactionsDeclinedTransactionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .declined_transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeclinedTransactionsDeclinedTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.declined_transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeclinedTransactionsDeclinedTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.declined_transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeclinedTransactionsDeclinedTransactionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeclinedTransactionsDeclinedTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.declined_transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeclinedTransactionsDeclinedTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.declined_transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeclinedTransactionsDeclinedTransactionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDigitalWalletTokensQueryKey(
  options?: Parameters<typeof client.digital_wallet_tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['digital_wallet_tokens', '/digital_wallet_tokens', keyArgs] as const
}

export function getDigitalWalletTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>['error'], null>,
>(options?: Parameters<typeof client.digital_wallet_tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDigitalWalletTokensQueryKey>
  >({
    queryKey: getDigitalWalletTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.digital_wallet_tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDigitalWalletTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDigitalWalletTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.digital_wallet_tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDigitalWalletTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDigitalWalletTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDigitalWalletTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.digital_wallet_tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDigitalWalletTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDigitalWalletTokensDigitalWalletTokenIdQueryKey(
  params: Parameters<typeof client.digital_wallet_tokens>[0],
) {
  return [
    'digital_wallet_tokens',
    '/digital_wallet_tokens/{digital_wallet_token_id}',
    params,
  ] as const
}

export function getDigitalWalletTokensDigitalWalletTokenIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.digital_wallet_tokens>[0],
  options?: Parameters<ReturnType<typeof client.digital_wallet_tokens>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDigitalWalletTokensDigitalWalletTokenIdQueryKey>
  >({
    queryKey: getDigitalWalletTokensDigitalWalletTokenIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .digital_wallet_tokens(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDigitalWalletTokensDigitalWalletTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.digital_wallet_tokens>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDigitalWalletTokensDigitalWalletTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.digital_wallet_tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDigitalWalletTokensDigitalWalletTokenIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDigitalWalletTokensDigitalWalletTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.digital_wallet_tokens>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDigitalWalletTokensDigitalWalletTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.digital_wallet_tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDigitalWalletTokensDigitalWalletTokenIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocumentsDocumentIdQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{document_id}', params] as const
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

export function useDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentsDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEntitiesQueryKey(options?: Parameters<typeof client.entities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities', keyArgs] as const
}

export function getEntitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesQueryKey>
  >({
    queryKey: getEntitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEntities<
  TData = Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEntities<
  TData = Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEntitiesMutationKey() {
  return ['entities', '/entities', 'POST'] as const
}

export function getPostEntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.entities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.entities.post>[0]
      options?: Parameters<typeof client.entities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.entities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.entities.post>[0]
          options?: Parameters<typeof client.entities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEntitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEntitiesEntityIdQueryKey(params: Parameters<typeof client.entities>[0]) {
  return ['entities', '/entities/{entity_id}', params] as const
}

export function getEntitiesEntityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.entities>[0],
  options?: Parameters<ReturnType<typeof client.entities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesEntityIdQueryKey>
  >({
    queryKey: getEntitiesEntityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .entities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEntitiesEntityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.entities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesEntityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEntitiesEntityIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEntitiesEntityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.entities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesEntityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEntitiesEntityIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEntitiesEntityIdSupplementalDocumentsMutationKey() {
  return ['entities', '/entities/{entity_id}/supplemental_documents', 'POST'] as const
}

export function getPostEntitiesEntityIdSupplementalDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.entities>['supplemental_documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities>['supplemental_documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.entities>['supplemental_documents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.entities>['supplemental_documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEntitiesEntityIdSupplementalDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .entities(params)
        .supplemental_documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEntitiesEntityIdSupplementalDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.entities>['supplemental_documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities>['supplemental_documents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.entities>['supplemental_documents']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.entities>['supplemental_documents']['post']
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
  const mutationDefaults = getPostEntitiesEntityIdSupplementalDocumentsMutationOptions<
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

export function getEventSubscriptionsQueryKey(
  options?: Parameters<typeof client.event_subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['event_subscriptions', '/event_subscriptions', keyArgs] as const
}

export function getEventSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.event_subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.event_subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.event_subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventSubscriptionsQueryKey>
  >({
    queryKey: getEventSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.event_subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.event_subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.event_subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.event_subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.event_subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.event_subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.event_subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEventSubscriptionsMutationKey() {
  return ['event_subscriptions', '/event_subscriptions', 'POST'] as const
}

export function getPostEventSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.event_subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.event_subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.event_subscriptions.post>[0]
      options?: Parameters<typeof client.event_subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.event_subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.event_subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.event_subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.event_subscriptions.post>[0]
          options?: Parameters<typeof client.event_subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventSubscriptionsEventSubscriptionIdQueryKey(
  params: Parameters<typeof client.event_subscriptions>[0],
) {
  return ['event_subscriptions', '/event_subscriptions/{event_subscription_id}', params] as const
}

export function getEventSubscriptionsEventSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event_subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.event_subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventSubscriptionsEventSubscriptionIdQueryKey>
  >({
    queryKey: getEventSubscriptionsEventSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event_subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventSubscriptionsEventSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event_subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventSubscriptionsEventSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event_subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventSubscriptionsEventSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventSubscriptionsEventSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event_subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventSubscriptionsEventSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.event_subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventSubscriptionsEventSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchEventSubscriptionsEventSubscriptionIdMutationKey() {
  return ['event_subscriptions', '/event_subscriptions/{event_subscription_id}', 'PATCH'] as const
}

export function getPatchEventSubscriptionsEventSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.event_subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.event_subscriptions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.event_subscriptions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEventSubscriptionsEventSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.event_subscriptions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEventSubscriptionsEventSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.event_subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.event_subscriptions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.event_subscriptions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEventSubscriptionsEventSubscriptionIdMutationOptions<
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

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsEventIdQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{event_id}', params] as const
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

export function useEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExternalAccountsQueryKey(
  options?: Parameters<typeof client.external_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['external_accounts', '/external_accounts', keyArgs] as const
}

export function getExternalAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.external_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.external_accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.external_accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.external_accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExternalAccountsQueryKey>
  >({
    queryKey: getExternalAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.external_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExternalAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.external_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.external_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.external_accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExternalAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.external_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExternalAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExternalAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.external_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.external_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.external_accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExternalAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.external_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExternalAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostExternalAccountsMutationKey() {
  return ['external_accounts', '/external_accounts', 'POST'] as const
}

export function getPostExternalAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.external_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.external_accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.external_accounts.post>[0]
      options?: Parameters<typeof client.external_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExternalAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.external_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.external_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.external_accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.external_accounts.post>[0]
          options?: Parameters<typeof client.external_accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExternalAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExternalAccountsExternalAccountIdQueryKey(
  params: Parameters<typeof client.external_accounts>[0],
) {
  return ['external_accounts', '/external_accounts/{external_account_id}', params] as const
}

export function getExternalAccountsExternalAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.external_accounts>[0],
  options?: Parameters<ReturnType<typeof client.external_accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExternalAccountsExternalAccountIdQueryKey>
  >({
    queryKey: getExternalAccountsExternalAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .external_accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExternalAccountsExternalAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.external_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExternalAccountsExternalAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.external_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExternalAccountsExternalAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExternalAccountsExternalAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.external_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExternalAccountsExternalAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.external_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExternalAccountsExternalAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchExternalAccountsExternalAccountIdMutationKey() {
  return ['external_accounts', '/external_accounts/{external_account_id}', 'PATCH'] as const
}

export function getPatchExternalAccountsExternalAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.external_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.external_accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.external_accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.external_accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExternalAccountsExternalAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.external_accounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExternalAccountsExternalAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.external_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.external_accounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.external_accounts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.external_accounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExternalAccountsExternalAccountIdMutationOptions<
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

export function getFilesQueryKey(options?: Parameters<typeof client.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files', keyArgs] as const
}

export function getFilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(options?: Parameters<typeof client.files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesQueryKey>
  >({
    queryKey: getFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesMutationKey() {
  return ['files', '/files', 'POST'] as const
}

export function getPostFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.files.post>[0]
          options?: Parameters<typeof client.files.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdQueryKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}', params] as const
}

export function getFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdQueryKey>
  >({
    queryKey: getFilesFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsCurrentQueryKey() {
  return ['groups', '/groups/current'] as const
}

export function getGroupsCurrentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.current.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.current.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.current.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.current.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsCurrentQueryKey>
  >({
    queryKey: getGroupsCurrentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsCurrent<
  TData = Extract<Awaited<ReturnType<typeof client.groups.current.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.current.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsCurrent<
  TData = Extract<Awaited<ReturnType<typeof client.groups.current.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.current.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInboundAchTransferReturnsQueryKey(
  options?: Parameters<typeof client.inbound_ach_transfer_returns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbound_ach_transfer_returns', '/inbound_ach_transfer_returns', keyArgs] as const
}

export function getInboundAchTransferReturnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.inbound_ach_transfer_returns.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboundAchTransferReturnsQueryKey>
  >({
    queryKey: getInboundAchTransferReturnsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inbound_ach_transfer_returns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInboundAchTransferReturns<
  TData = Extract<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundAchTransferReturnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbound_ach_transfer_returns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboundAchTransferReturnsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInboundAchTransferReturns<
  TData = Extract<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundAchTransferReturnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbound_ach_transfer_returns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboundAchTransferReturnsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInboundAchTransferReturnsMutationKey() {
  return ['inbound_ach_transfer_returns', '/inbound_ach_transfer_returns', 'POST'] as const
}

export function getPostInboundAchTransferReturnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.inbound_ach_transfer_returns.post>[0]
      options?: Parameters<typeof client.inbound_ach_transfer_returns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboundAchTransferReturnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbound_ach_transfer_returns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboundAchTransferReturns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.inbound_ach_transfer_returns.post>[0]
          options?: Parameters<typeof client.inbound_ach_transfer_returns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInboundAchTransferReturnsMutationOptions<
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

export function getInboundAchTransferReturnsInboundAchTransferReturnIdQueryKey(
  params: Parameters<typeof client.inbound_ach_transfer_returns>[0],
) {
  return [
    'inbound_ach_transfer_returns',
    '/inbound_ach_transfer_returns/{inbound_ach_transfer_return_id}',
    params,
  ] as const
}

export function getInboundAchTransferReturnsInboundAchTransferReturnIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound_ach_transfer_returns>[0],
  options?: Parameters<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboundAchTransferReturnsInboundAchTransferReturnIdQueryKey>
  >({
    queryKey: getInboundAchTransferReturnsInboundAchTransferReturnIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inbound_ach_transfer_returns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInboundAchTransferReturnsInboundAchTransferReturnId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound_ach_transfer_returns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundAchTransferReturnsInboundAchTransferReturnIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInboundAchTransferReturnsInboundAchTransferReturnIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboundAchTransferReturnsInboundAchTransferReturnId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound_ach_transfer_returns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundAchTransferReturnsInboundAchTransferReturnIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboundAchTransferReturnsInboundAchTransferReturnIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInboundWireDrawdownRequestsQueryKey(
  options?: Parameters<typeof client.inbound_wire_drawdown_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbound_wire_drawdown_requests', '/inbound_wire_drawdown_requests', keyArgs] as const
}

export function getInboundWireDrawdownRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.inbound_wire_drawdown_requests.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboundWireDrawdownRequestsQueryKey>
  >({
    queryKey: getInboundWireDrawdownRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inbound_wire_drawdown_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInboundWireDrawdownRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundWireDrawdownRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbound_wire_drawdown_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInboundWireDrawdownRequestsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboundWireDrawdownRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundWireDrawdownRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbound_wire_drawdown_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboundWireDrawdownRequestsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdQueryKey(
  params: Parameters<typeof client.inbound_wire_drawdown_requests>[0],
) {
  return [
    'inbound_wire_drawdown_requests',
    '/inbound_wire_drawdown_requests/{inbound_wire_drawdown_request_id}',
    params,
  ] as const
}

export function getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound_wire_drawdown_requests>[0],
  options?: Parameters<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdQueryKey>
  >({
    queryKey: getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inbound_wire_drawdown_requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInboundWireDrawdownRequestsInboundWireDrawdownRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound_wire_drawdown_requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboundWireDrawdownRequestsInboundWireDrawdownRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound_wire_drawdown_requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLimitsQueryKey(options?: Parameters<typeof client.limits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['limits', '/limits', keyArgs] as const
}

export function getLimitsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.limits.get>>['error'], null>,
>(options?: Parameters<typeof client.limits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.limits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLimitsQueryKey>
  >({
    queryKey: getLimitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLimits<
  TData = Extract<Awaited<ReturnType<typeof client.limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.limits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLimits<
  TData = Extract<Awaited<ReturnType<typeof client.limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.limits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLimitsMutationKey() {
  return ['limits', '/limits', 'POST'] as const
}

export function getPostLimitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.limits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.limits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.limits.post>[0]
      options?: Parameters<typeof client.limits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.limits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.limits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.limits.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.limits.post>[0]
          options?: Parameters<typeof client.limits.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLimitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLimitsLimitIdQueryKey(params: Parameters<typeof client.limits>[0]) {
  return ['limits', '/limits/{limit_id}', params] as const
}

export function getLimitsLimitIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.limits>[0],
  options?: Parameters<ReturnType<typeof client.limits>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLimitsLimitIdQueryKey>
  >({
    queryKey: getLimitsLimitIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .limits(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLimitsLimitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.limits>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLimitsLimitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.limits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLimitsLimitIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLimitsLimitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.limits>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLimitsLimitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.limits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLimitsLimitIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchLimitsLimitIdMutationKey() {
  return ['limits', '/limits/{limit_id}', 'PATCH'] as const
}

export function getPatchLimitsLimitIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.limits>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.limits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.limits>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.limits>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.limits>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLimitsLimitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.limits(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLimitsLimitId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.limits>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.limits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.limits>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.limits>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.limits>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchLimitsLimitIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauthConnectionsQueryKey(
  options?: Parameters<typeof client.oauth_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth_connections', '/oauth_connections', keyArgs] as const
}

export function getOauthConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth_connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_connections.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth_connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth_connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthConnectionsQueryKey>
  >({
    queryKey: getOauthConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth_connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauthConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth_connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth_connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth_connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOauthConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauthConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth_connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth_connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth_connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOauthConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOauthConnectionsOauthConnectionIdQueryKey(
  params: Parameters<typeof client.oauth_connections>[0],
) {
  return ['oauth_connections', '/oauth_connections/{oauth_connection_id}', params] as const
}

export function getOauthConnectionsOauthConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_connections>[0],
  options?: Parameters<ReturnType<typeof client.oauth_connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOauthConnectionsOauthConnectionIdQueryKey>
  >({
    queryKey: getOauthConnectionsOauthConnectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .oauth_connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOauthConnectionsOauthConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthConnectionsOauthConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.oauth_connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOauthConnectionsOauthConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOauthConnectionsOauthConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthConnectionsOauthConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.oauth_connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOauthConnectionsOauthConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPendingTransactionsQueryKey(
  options?: Parameters<typeof client.pending_transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pending_transactions', '/pending_transactions', keyArgs] as const
}

export function getPendingTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pending_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pending_transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.pending_transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pending_transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPendingTransactionsQueryKey>
  >({
    queryKey: getPendingTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pending_transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePendingTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pending_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pending_transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pending_transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPendingTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pending_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPendingTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePendingTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pending_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pending_transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pending_transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPendingTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pending_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPendingTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPendingTransactionsPendingTransactionIdQueryKey(
  params: Parameters<typeof client.pending_transactions>[0],
) {
  return ['pending_transactions', '/pending_transactions/{pending_transaction_id}', params] as const
}

export function getPendingTransactionsPendingTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pending_transactions>[0],
  options?: Parameters<ReturnType<typeof client.pending_transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPendingTransactionsPendingTransactionIdQueryKey>
  >({
    queryKey: getPendingTransactionsPendingTransactionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pending_transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePendingTransactionsPendingTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pending_transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPendingTransactionsPendingTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pending_transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPendingTransactionsPendingTransactionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePendingTransactionsPendingTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pending_transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPendingTransactionsPendingTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pending_transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPendingTransactionsPendingTransactionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRealTimeDecisionsRealTimeDecisionIdQueryKey(
  params: Parameters<typeof client.real_time_decisions>[0],
) {
  return ['real_time_decisions', '/real_time_decisions/{real_time_decision_id}', params] as const
}

export function getRealTimeDecisionsRealTimeDecisionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.real_time_decisions>[0],
  options?: Parameters<ReturnType<typeof client.real_time_decisions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealTimeDecisionsRealTimeDecisionIdQueryKey>
  >({
    queryKey: getRealTimeDecisionsRealTimeDecisionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .real_time_decisions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRealTimeDecisionsRealTimeDecisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.real_time_decisions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRealTimeDecisionsRealTimeDecisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.real_time_decisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRealTimeDecisionsRealTimeDecisionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRealTimeDecisionsRealTimeDecisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.real_time_decisions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRealTimeDecisionsRealTimeDecisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.real_time_decisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRealTimeDecisionsRealTimeDecisionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRealTimeDecisionsRealTimeDecisionIdActionMutationKey() {
  return [
    'real_time_decisions',
    '/real_time_decisions/{real_time_decision_id}/action',
    'POST',
  ] as const
}

export function getPostRealTimeDecisionsRealTimeDecisionIdActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['action']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.real_time_decisions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['action']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.real_time_decisions>['action']['post']>[0]
      options?: Parameters<ReturnType<typeof client.real_time_decisions>['action']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealTimeDecisionsRealTimeDecisionIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.real_time_decisions(params).action.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealTimeDecisionsRealTimeDecisionIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['action']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.real_time_decisions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['action']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.real_time_decisions>['action']['post']>[0]
          options?: Parameters<ReturnType<typeof client.real_time_decisions>['action']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealTimeDecisionsRealTimeDecisionIdActionMutationOptions<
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

export function getRoutingNumbersQueryKey(
  options: Parameters<typeof client.routing_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['routing_numbers', '/routing_numbers', keyArgs] as const
}

export function getRoutingNumbersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.routing_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.routing_numbers.get>>['error'], null>,
>(options: Parameters<typeof client.routing_numbers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.routing_numbers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoutingNumbersQueryKey>
  >({
    queryKey: getRoutingNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.routing_numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoutingNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.routing_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.routing_numbers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.routing_numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRoutingNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.routing_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRoutingNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoutingNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.routing_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.routing_numbers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.routing_numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRoutingNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.routing_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRoutingNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSimulationsAccountStatementsMutationKey() {
  return ['simulations', '/simulations/account_statements', 'POST'] as const
}

export function getPostSimulationsAccountStatementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.account_statements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.simulations.account_statements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.account_statements.post>[0]
      options?: Parameters<typeof client.simulations.account_statements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsAccountStatementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.account_statements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsAccountStatements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.account_statements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.simulations.account_statements.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.simulations.account_statements.post>[0]
          options?: Parameters<typeof client.simulations.account_statements.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimulationsAccountStatementsMutationOptions<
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

export function getPostSimulationsAccountTransfersAccountTransferIdCompleteMutationKey() {
  return [
    'simulations',
    '/simulations/account_transfers/{account_transfer_id}/complete',
    'POST',
  ] as const
}

export function getPostSimulationsAccountTransfersAccountTransferIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.account_transfers>['complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.account_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.simulations.account_transfers>['complete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.simulations.account_transfers>['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.simulations.account_transfers>['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsAccountTransfersAccountTransferIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .account_transfers(params)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsAccountTransfersAccountTransferIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.account_transfers>['complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.account_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.account_transfers>['complete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.simulations.account_transfers>['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.account_transfers>['complete']['post']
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
    getPostSimulationsAccountTransfersAccountTransferIdCompleteMutationOptions<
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

export function getPostSimulationsAchTransfersAchTransferIdReturnMutationKey() {
  return ['simulations', '/simulations/ach_transfers/{ach_transfer_id}/return', 'POST'] as const
}

export function getPostSimulationsAchTransfersAchTransferIdReturnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.ach_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>[0]
      options?: Parameters<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsAchTransfersAchTransferIdReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .ach_transfers(params)
        .return.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsAchTransfersAchTransferIdReturn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.ach_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.ach_transfers>['return']['post']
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
  const mutationDefaults = getPostSimulationsAchTransfersAchTransferIdReturnMutationOptions<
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

export function getPostSimulationsAchTransfersAchTransferIdSubmitMutationKey() {
  return ['simulations', '/simulations/ach_transfers/{ach_transfer_id}/submit', 'POST'] as const
}

export function getPostSimulationsAchTransfersAchTransferIdSubmitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.ach_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsAchTransfersAchTransferIdSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .ach_transfers(params)
        .submit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsAchTransfersAchTransferIdSubmit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.ach_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.simulations.ach_transfers>['submit']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.ach_transfers>['submit']['post']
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
  const mutationDefaults = getPostSimulationsAchTransfersAchTransferIdSubmitMutationOptions<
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

export function getPostSimulationsCardAuthorizationsMutationKey() {
  return ['simulations', '/simulations/card_authorizations', 'POST'] as const
}

export function getPostSimulationsCardAuthorizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.card_authorizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.simulations.card_authorizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.card_authorizations.post>[0]
      options?: Parameters<typeof client.simulations.card_authorizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsCardAuthorizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.card_authorizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsCardAuthorizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.card_authorizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.simulations.card_authorizations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.simulations.card_authorizations.post>[0]
          options?: Parameters<typeof client.simulations.card_authorizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimulationsCardAuthorizationsMutationOptions<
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

export function getPostSimulationsCardDisputesCardDisputeIdActionMutationKey() {
  return ['simulations', '/simulations/card_disputes/{card_dispute_id}/action', 'POST'] as const
}

export function getPostSimulationsCardDisputesCardDisputeIdActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.card_disputes>['action']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.card_disputes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations.card_disputes>['action']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.simulations.card_disputes>['action']['post']>[0]
      options?: Parameters<ReturnType<typeof client.simulations.card_disputes>['action']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsCardDisputesCardDisputeIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .card_disputes(params)
        .action.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsCardDisputesCardDisputeIdAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.card_disputes>['action']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.card_disputes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.card_disputes>['action']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.simulations.card_disputes>['action']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.card_disputes>['action']['post']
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
  const mutationDefaults = getPostSimulationsCardDisputesCardDisputeIdActionMutationOptions<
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

export function getPostSimulationsCardRefundsMutationKey() {
  return ['simulations', '/simulations/card_refunds', 'POST'] as const
}

export function getPostSimulationsCardRefundsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.simulations.card_refunds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.simulations.card_refunds.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.card_refunds.post>[0]
      options?: Parameters<typeof client.simulations.card_refunds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsCardRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.card_refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsCardRefunds<
  TError = Exclude<Awaited<ReturnType<typeof client.simulations.card_refunds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.simulations.card_refunds.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.simulations.card_refunds.post>[0]
          options?: Parameters<typeof client.simulations.card_refunds.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimulationsCardRefundsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSimulationsCardSettlementsMutationKey() {
  return ['simulations', '/simulations/card_settlements', 'POST'] as const
}

export function getPostSimulationsCardSettlementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.card_settlements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.simulations.card_settlements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.card_settlements.post>[0]
      options?: Parameters<typeof client.simulations.card_settlements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsCardSettlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.card_settlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsCardSettlements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.card_settlements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.simulations.card_settlements.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.simulations.card_settlements.post>[0]
          options?: Parameters<typeof client.simulations.card_settlements.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimulationsCardSettlementsMutationOptions<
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

export function getPostSimulationsCheckDepositsCheckDepositIdRejectMutationKey() {
  return ['simulations', '/simulations/check_deposits/{check_deposit_id}/reject', 'POST'] as const
}

export function getPostSimulationsCheckDepositsCheckDepositIdRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_deposits>['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.check_deposits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations.check_deposits>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.simulations.check_deposits>['reject']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.simulations.check_deposits>['reject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsCheckDepositsCheckDepositIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .check_deposits(params)
        .reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsCheckDepositsCheckDepositIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_deposits>['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.check_deposits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.check_deposits>['reject']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.simulations.check_deposits>['reject']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.check_deposits>['reject']['post']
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
  const mutationDefaults = getPostSimulationsCheckDepositsCheckDepositIdRejectMutationOptions<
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

export function getPostSimulationsCheckDepositsCheckDepositIdReturnMutationKey() {
  return ['simulations', '/simulations/check_deposits/{check_deposit_id}/return', 'POST'] as const
}

export function getPostSimulationsCheckDepositsCheckDepositIdReturnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_deposits>['return']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.check_deposits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations.check_deposits>['return']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.simulations.check_deposits>['return']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.simulations.check_deposits>['return']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsCheckDepositsCheckDepositIdReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .check_deposits(params)
        .return.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsCheckDepositsCheckDepositIdReturn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_deposits>['return']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.check_deposits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.check_deposits>['return']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.simulations.check_deposits>['return']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.check_deposits>['return']['post']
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
  const mutationDefaults = getPostSimulationsCheckDepositsCheckDepositIdReturnMutationOptions<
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

export function getPostSimulationsCheckDepositsCheckDepositIdSubmitMutationKey() {
  return ['simulations', '/simulations/check_deposits/{check_deposit_id}/submit', 'POST'] as const
}

export function getPostSimulationsCheckDepositsCheckDepositIdSubmitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_deposits>['submit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.check_deposits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations.check_deposits>['submit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.simulations.check_deposits>['submit']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.simulations.check_deposits>['submit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsCheckDepositsCheckDepositIdSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .check_deposits(params)
        .submit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsCheckDepositsCheckDepositIdSubmit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_deposits>['submit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.check_deposits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.check_deposits>['submit']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.simulations.check_deposits>['submit']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.check_deposits>['submit']['post']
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
  const mutationDefaults = getPostSimulationsCheckDepositsCheckDepositIdSubmitMutationOptions<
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

export function getPostSimulationsCheckTransfersCheckTransferIdDepositMutationKey() {
  return [
    'simulations',
    '/simulations/check_transfers/{check_transfer_id}/deposit',
    'POST',
  ] as const
}

export function getPostSimulationsCheckTransfersCheckTransferIdDepositMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_transfers>['deposit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.check_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations.check_transfers>['deposit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.simulations.check_transfers>['deposit']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.simulations.check_transfers>['deposit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsCheckTransfersCheckTransferIdDepositMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .check_transfers(params)
        .deposit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsCheckTransfersCheckTransferIdDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_transfers>['deposit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.check_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.check_transfers>['deposit']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.simulations.check_transfers>['deposit']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.check_transfers>['deposit']['post']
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
  const mutationDefaults = getPostSimulationsCheckTransfersCheckTransferIdDepositMutationOptions<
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

export function getPostSimulationsCheckTransfersCheckTransferIdMailMutationKey() {
  return ['simulations', '/simulations/check_transfers/{check_transfer_id}/mail', 'POST'] as const
}

export function getPostSimulationsCheckTransfersCheckTransferIdMailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.check_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>[0]
      options?: Parameters<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsCheckTransfersCheckTransferIdMailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .check_transfers(params)
        .mail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsCheckTransfersCheckTransferIdMail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.check_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.simulations.check_transfers>['mail']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.check_transfers>['mail']['post']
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
  const mutationDefaults = getPostSimulationsCheckTransfersCheckTransferIdMailMutationOptions<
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

export function getPostSimulationsDigitalWalletTokenRequestsMutationKey() {
  return ['simulations', '/simulations/digital_wallet_token_requests', 'POST'] as const
}

export function getPostSimulationsDigitalWalletTokenRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.digital_wallet_token_requests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.simulations.digital_wallet_token_requests.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.digital_wallet_token_requests.post>[0]
      options?: Parameters<typeof client.simulations.digital_wallet_token_requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsDigitalWalletTokenRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.digital_wallet_token_requests.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsDigitalWalletTokenRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.digital_wallet_token_requests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.simulations.digital_wallet_token_requests.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.simulations.digital_wallet_token_requests.post>[0]
          options?: Parameters<typeof client.simulations.digital_wallet_token_requests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimulationsDigitalWalletTokenRequestsMutationOptions<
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

export function getPostSimulationsDocumentsMutationKey() {
  return ['simulations', '/simulations/documents', 'POST'] as const
}

export function getPostSimulationsDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.simulations.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.simulations.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.documents.post>[0]
      options?: Parameters<typeof client.simulations.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.simulations.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.simulations.documents.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.simulations.documents.post>[0]
          options?: Parameters<typeof client.simulations.documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimulationsDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSimulationsInboundAchTransfersMutationKey() {
  return ['simulations', '/simulations/inbound_ach_transfers', 'POST'] as const
}

export function getPostSimulationsInboundAchTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.inbound_ach_transfers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.simulations.inbound_ach_transfers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.inbound_ach_transfers.post>[0]
      options?: Parameters<typeof client.simulations.inbound_ach_transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsInboundAchTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.inbound_ach_transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsInboundAchTransfers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.inbound_ach_transfers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.simulations.inbound_ach_transfers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.simulations.inbound_ach_transfers.post>[0]
          options?: Parameters<typeof client.simulations.inbound_ach_transfers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimulationsInboundAchTransfersMutationOptions<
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

export function getPostSimulationsInboundRealTimePaymentsTransfersMutationKey() {
  return ['simulations', '/simulations/inbound_real_time_payments_transfers', 'POST'] as const
}

export function getPostSimulationsInboundRealTimePaymentsTransfersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.simulations.inbound_real_time_payments_transfers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.simulations.inbound_real_time_payments_transfers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.inbound_real_time_payments_transfers.post>[0]
      options?: Parameters<typeof client.simulations.inbound_real_time_payments_transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsInboundRealTimePaymentsTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.inbound_real_time_payments_transfers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsInboundRealTimePaymentsTransfers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.simulations.inbound_real_time_payments_transfers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.simulations.inbound_real_time_payments_transfers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.simulations.inbound_real_time_payments_transfers.post>[0]
          options?: Parameters<
            typeof client.simulations.inbound_real_time_payments_transfers.post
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
  const mutationDefaults = getPostSimulationsInboundRealTimePaymentsTransfersMutationOptions<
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

export function getPostSimulationsInboundWireDrawdownRequestsMutationKey() {
  return ['simulations', '/simulations/inbound_wire_drawdown_requests', 'POST'] as const
}

export function getPostSimulationsInboundWireDrawdownRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.inbound_wire_drawdown_requests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.simulations.inbound_wire_drawdown_requests.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.inbound_wire_drawdown_requests.post>[0]
      options?: Parameters<typeof client.simulations.inbound_wire_drawdown_requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsInboundWireDrawdownRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.inbound_wire_drawdown_requests.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsInboundWireDrawdownRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.inbound_wire_drawdown_requests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.simulations.inbound_wire_drawdown_requests.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.simulations.inbound_wire_drawdown_requests.post>[0]
          options?: Parameters<typeof client.simulations.inbound_wire_drawdown_requests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimulationsInboundWireDrawdownRequestsMutationOptions<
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

export function getPostSimulationsInboundWireTransfersMutationKey() {
  return ['simulations', '/simulations/inbound_wire_transfers', 'POST'] as const
}

export function getPostSimulationsInboundWireTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.inbound_wire_transfers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.simulations.inbound_wire_transfers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.simulations.inbound_wire_transfers.post>[0]
      options?: Parameters<typeof client.simulations.inbound_wire_transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsInboundWireTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations.inbound_wire_transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsInboundWireTransfers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.inbound_wire_transfers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.simulations.inbound_wire_transfers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.simulations.inbound_wire_transfers.post>[0]
          options?: Parameters<typeof client.simulations.inbound_wire_transfers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimulationsInboundWireTransfersMutationOptions<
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

export function getPostSimulationsWireTransfersWireTransferIdReverseMutationKey() {
  return ['simulations', '/simulations/wire_transfers/{wire_transfer_id}/reverse', 'POST'] as const
}

export function getPostSimulationsWireTransfersWireTransferIdReverseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.wire_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsWireTransfersWireTransferIdReverseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .wire_transfers(params)
        .reverse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsWireTransfersWireTransferIdReverse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.wire_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']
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
  const mutationDefaults = getPostSimulationsWireTransfersWireTransferIdReverseMutationOptions<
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

export function getPostSimulationsWireTransfersWireTransferIdSubmitMutationKey() {
  return ['simulations', '/simulations/wire_transfers/{wire_transfer_id}/submit', 'POST'] as const
}

export function getPostSimulationsWireTransfersWireTransferIdSubmitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.wire_transfers>['submit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.simulations.wire_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.simulations.wire_transfers>['submit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.simulations.wire_transfers>['submit']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.simulations.wire_transfers>['submit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimulationsWireTransfersWireTransferIdSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.simulations
        .wire_transfers(params)
        .submit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimulationsWireTransfersWireTransferIdSubmit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.wire_transfers>['submit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.simulations.wire_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.simulations.wire_transfers>['submit']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.simulations.wire_transfers>['submit']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.simulations.wire_transfers>['submit']['post']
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
  const mutationDefaults = getPostSimulationsWireTransfersWireTransferIdSubmitMutationOptions<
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

export function useTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTransactionsTransactionIdQueryKey(
  params: Parameters<typeof client.transactions>[0],
) {
  return ['transactions', '/transactions/{transaction_id}', params] as const
}

export function getTransactionsTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: Parameters<ReturnType<typeof client.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsTransactionIdQueryKey>
  >({
    queryKey: getTransactionsTransactionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransactionsTransactionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransactionsTransactionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWireDrawdownRequestsQueryKey(
  options?: Parameters<typeof client.wire_drawdown_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wire_drawdown_requests', '/wire_drawdown_requests', keyArgs] as const
}

export function getWireDrawdownRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>['error'], null>,
>(options?: Parameters<typeof client.wire_drawdown_requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWireDrawdownRequestsQueryKey>
  >({
    queryKey: getWireDrawdownRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wire_drawdown_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWireDrawdownRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWireDrawdownRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wire_drawdown_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWireDrawdownRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWireDrawdownRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWireDrawdownRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wire_drawdown_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWireDrawdownRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWireDrawdownRequestsMutationKey() {
  return ['wire_drawdown_requests', '/wire_drawdown_requests', 'POST'] as const
}

export function getPostWireDrawdownRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wire_drawdown_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wire_drawdown_requests.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wire_drawdown_requests.post>[0]
      options?: Parameters<typeof client.wire_drawdown_requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWireDrawdownRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wire_drawdown_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWireDrawdownRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.wire_drawdown_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.wire_drawdown_requests.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.wire_drawdown_requests.post>[0]
          options?: Parameters<typeof client.wire_drawdown_requests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWireDrawdownRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWireDrawdownRequestsWireDrawdownRequestIdQueryKey(
  params: Parameters<typeof client.wire_drawdown_requests>[0],
) {
  return [
    'wire_drawdown_requests',
    '/wire_drawdown_requests/{wire_drawdown_request_id}',
    params,
  ] as const
}

export function getWireDrawdownRequestsWireDrawdownRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_drawdown_requests>[0],
  options?: Parameters<ReturnType<typeof client.wire_drawdown_requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWireDrawdownRequestsWireDrawdownRequestIdQueryKey>
  >({
    queryKey: getWireDrawdownRequestsWireDrawdownRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wire_drawdown_requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWireDrawdownRequestsWireDrawdownRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_drawdown_requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWireDrawdownRequestsWireDrawdownRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wire_drawdown_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWireDrawdownRequestsWireDrawdownRequestIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWireDrawdownRequestsWireDrawdownRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_drawdown_requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWireDrawdownRequestsWireDrawdownRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wire_drawdown_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWireDrawdownRequestsWireDrawdownRequestIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWireTransfersQueryKey(
  options?: Parameters<typeof client.wire_transfers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wire_transfers', '/wire_transfers', keyArgs] as const
}

export function getWireTransfersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wire_transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wire_transfers.get>>['error'], null>,
>(options?: Parameters<typeof client.wire_transfers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wire_transfers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWireTransfersQueryKey>
  >({
    queryKey: getWireTransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wire_transfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWireTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.wire_transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wire_transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wire_transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWireTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wire_transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWireTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWireTransfers<
  TData = Extract<Awaited<ReturnType<typeof client.wire_transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wire_transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wire_transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWireTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wire_transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWireTransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWireTransfersMutationKey() {
  return ['wire_transfers', '/wire_transfers', 'POST'] as const
}

export function getPostWireTransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wire_transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wire_transfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wire_transfers.post>[0]
      options?: Parameters<typeof client.wire_transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWireTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wire_transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWireTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.wire_transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.wire_transfers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.wire_transfers.post>[0]
          options?: Parameters<typeof client.wire_transfers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWireTransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWireTransfersWireTransferIdQueryKey(
  params: Parameters<typeof client.wire_transfers>[0],
) {
  return ['wire_transfers', '/wire_transfers/{wire_transfer_id}', params] as const
}

export function getWireTransfersWireTransferIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_transfers>[0],
  options?: Parameters<ReturnType<typeof client.wire_transfers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWireTransfersWireTransferIdQueryKey>
  >({
    queryKey: getWireTransfersWireTransferIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wire_transfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWireTransfersWireTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_transfers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWireTransfersWireTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wire_transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWireTransfersWireTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWireTransfersWireTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_transfers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWireTransfersWireTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wire_transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWireTransfersWireTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWireTransfersWireTransferIdApproveMutationKey() {
  return ['wire_transfers', '/wire_transfers/{wire_transfer_id}/approve', 'POST'] as const
}

export function getPostWireTransfersWireTransferIdApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wire_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wire_transfers>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wire_transfers>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWireTransfersWireTransferIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wire_transfers(params).approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWireTransfersWireTransferIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wire_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.wire_transfers>['approve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.wire_transfers>['approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWireTransfersWireTransferIdApproveMutationOptions<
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

export function getPostWireTransfersWireTransferIdCancelMutationKey() {
  return ['wire_transfers', '/wire_transfers/{wire_transfer_id}/cancel', 'POST'] as const
}

export function getPostWireTransfersWireTransferIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wire_transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wire_transfers>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wire_transfers>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWireTransfersWireTransferIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wire_transfers(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWireTransfersWireTransferIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wire_transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.wire_transfers>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.wire_transfers>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWireTransfersWireTransferIdCancelMutationOptions<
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
