import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAccountNumbersKey(
  options?: Parameters<typeof client.account_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_numbers', '/account_numbers', keyArgs] as const
}

export function useGetAccountNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.account_numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account_numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account_numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.account_numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account_numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account_numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountNumbersKey() {
  return ['account_numbers', '/account_numbers', 'POST'] as const
}

export function usePostAccountNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.account_numbers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account_numbers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account_numbers.post>[0]
      options?: Parameters<typeof client.account_numbers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account_numbers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account_numbers.post>[0]
        options?: Parameters<typeof client.account_numbers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account_numbers.post>[0]
            options?: Parameters<typeof client.account_numbers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account_numbers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountNumbersAccountNumberIdKey(
  params: Parameters<typeof client.account_numbers>[0],
) {
  return ['account_numbers', '/account_numbers/{account_number_id}', params] as const
}

export function useGetAccountNumbersAccountNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account_numbers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumbersAccountNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_numbers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountNumbersAccountNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account_numbers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountNumbersAccountNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_numbers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAccountNumbersAccountNumberIdKey() {
  return ['account_numbers', '/account_numbers/{account_number_id}', 'PATCH'] as const
}

export function usePatchAccountNumbersAccountNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_numbers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_numbers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account_numbers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.account_numbers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountNumbersAccountNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_numbers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account_numbers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.account_numbers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account_numbers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.account_numbers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account_numbers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountStatementsKey(
  options?: Parameters<typeof client.account_statements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_statements', '/account_statements', keyArgs] as const
}

export function useGetAccountStatements<
  TError = Exclude<Awaited<ReturnType<typeof client.account_statements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account_statements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account_statements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountStatementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account_statements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountStatements<
  TError = Exclude<Awaited<ReturnType<typeof client.account_statements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account_statements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account_statements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountStatementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account_statements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_statements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountStatementsAccountStatementIdKey(
  params: Parameters<typeof client.account_statements>[0],
) {
  return ['account_statements', '/account_statements/{account_statement_id}', params] as const
}

export function useGetAccountStatementsAccountStatementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_statements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account_statements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountStatementsAccountStatementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_statements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountStatementsAccountStatementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_statements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account_statements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountStatementsAccountStatementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_statements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_statements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountTransfersKey(
  options?: Parameters<typeof client.account_transfers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_transfers', '/account_transfers', keyArgs] as const
}

export function useGetAccountTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.account_transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account_transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account_transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account_transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.account_transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account_transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account_transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account_transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountTransfersKey() {
  return ['account_transfers', '/account_transfers', 'POST'] as const
}

export function usePostAccountTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.account_transfers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account_transfers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account_transfers.post>[0]
      options?: Parameters<typeof client.account_transfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account_transfers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account_transfers.post>[0]
        options?: Parameters<typeof client.account_transfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account_transfers.post>[0]
            options?: Parameters<typeof client.account_transfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account_transfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountTransfersAccountTransferIdKey(
  params: Parameters<typeof client.account_transfers>[0],
) {
  return ['account_transfers', '/account_transfers/{account_transfer_id}', params] as const
}

export function useGetAccountTransfersAccountTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account_transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountTransfersAccountTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountTransfersAccountTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account_transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountTransfersAccountTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account_transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountTransfersAccountTransferIdApproveKey() {
  return ['account_transfers', '/account_transfers/{account_transfer_id}/approve', 'POST'] as const
}

export function usePostAccountTransfersAccountTransferIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['approve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_transfers>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account_transfers>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account_transfers>['approve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountTransfersAccountTransferIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_transfers>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account_transfers>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account_transfers>['approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account_transfers>['approve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.account_transfers>['approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .account_transfers(params)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountTransfersAccountTransferIdCancelKey() {
  return ['account_transfers', '/account_transfers/{account_transfer_id}/cancel', 'POST'] as const
}

export function usePostAccountTransfersAccountTransferIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_transfers>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_transfers>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account_transfers>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account_transfers>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountTransfersAccountTransferIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account_transfers>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account_transfers>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account_transfers>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account_transfers>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.account_transfers>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .account_transfers(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function useGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounts.post>[0]
        options?: Parameters<typeof client.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{account_id}', params] as const
}

export function useGetAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAccountsAccountIdKey() {
  return ['accounts', '/accounts/{account_id}', 'PATCH'] as const
}

export function usePatchAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdCloseKey() {
  return ['accounts', '/accounts/{account_id}/close', 'POST'] as const
}

export function usePostAccountsAccountIdClose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['close']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['close']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounts>['close']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['close']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdCloseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['close']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounts>['close']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['close']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounts>['close']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['close']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).close.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAchPrenotificationsKey(
  options?: Parameters<typeof client.ach_prenotifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ach_prenotifications', '/ach_prenotifications', keyArgs] as const
}

export function useGetAchPrenotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.ach_prenotifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ach_prenotifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ach_prenotifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAchPrenotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ach_prenotifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ach_prenotifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAchPrenotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.ach_prenotifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ach_prenotifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ach_prenotifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAchPrenotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ach_prenotifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ach_prenotifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAchPrenotificationsKey() {
  return ['ach_prenotifications', '/ach_prenotifications', 'POST'] as const
}

export function usePostAchPrenotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.ach_prenotifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ach_prenotifications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ach_prenotifications.post>[0]
      options?: Parameters<typeof client.ach_prenotifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAchPrenotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ach_prenotifications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ach_prenotifications.post>[0]
        options?: Parameters<typeof client.ach_prenotifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ach_prenotifications.post>[0]
            options?: Parameters<typeof client.ach_prenotifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ach_prenotifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAchPrenotificationsAchPrenotificationIdKey(
  params: Parameters<typeof client.ach_prenotifications>[0],
) {
  return ['ach_prenotifications', '/ach_prenotifications/{ach_prenotification_id}', params] as const
}

export function useGetAchPrenotificationsAchPrenotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_prenotifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ach_prenotifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAchPrenotificationsAchPrenotificationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ach_prenotifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAchPrenotificationsAchPrenotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_prenotifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ach_prenotifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAchPrenotificationsAchPrenotificationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_prenotifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ach_prenotifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAchTransfersKey(options?: Parameters<typeof client.ach_transfers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ach_transfers', '/ach_transfers', keyArgs] as const
}

export function useGetAchTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.ach_transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ach_transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ach_transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAchTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ach_transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ach_transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAchTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.ach_transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ach_transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ach_transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAchTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ach_transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ach_transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAchTransfersKey() {
  return ['ach_transfers', '/ach_transfers', 'POST'] as const
}

export function usePostAchTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.ach_transfers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ach_transfers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ach_transfers.post>[0]
      options?: Parameters<typeof client.ach_transfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAchTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ach_transfers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ach_transfers.post>[0]
        options?: Parameters<typeof client.ach_transfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ach_transfers.post>[0]
            options?: Parameters<typeof client.ach_transfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ach_transfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAchTransfersAchTransferIdKey(
  params: Parameters<typeof client.ach_transfers>[0],
) {
  return ['ach_transfers', '/ach_transfers/{ach_transfer_id}', params] as const
}

export function useGetAchTransfersAchTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ach_transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAchTransfersAchTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ach_transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAchTransfersAchTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ach_transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAchTransfersAchTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ach_transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAchTransfersAchTransferIdApproveKey() {
  return ['ach_transfers', '/ach_transfers/{ach_transfer_id}/approve', 'POST'] as const
}

export function usePostAchTransfersAchTransferIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['approve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ach_transfers>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ach_transfers>['approve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAchTransfersAchTransferIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ach_transfers>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ach_transfers>['approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ach_transfers>['approve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ach_transfers>['approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ach_transfers(params)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAchTransfersAchTransferIdCancelKey() {
  return ['ach_transfers', '/ach_transfers/{ach_transfer_id}/cancel', 'POST'] as const
}

export function usePostAchTransfersAchTransferIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ach_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ach_transfers>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ach_transfers>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAchTransfersAchTransferIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ach_transfers>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ach_transfers>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ach_transfers>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ach_transfers>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ach_transfers>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ach_transfers(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardDisputesKey(options?: Parameters<typeof client.card_disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['card_disputes', '/card_disputes', keyArgs] as const
}

export function useGetCardDisputes<
  TError = Exclude<Awaited<ReturnType<typeof client.card_disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.card_disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.card_disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardDisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.card_disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.card_disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardDisputes<
  TError = Exclude<Awaited<ReturnType<typeof client.card_disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.card_disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.card_disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardDisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.card_disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.card_disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCardDisputesKey() {
  return ['card_disputes', '/card_disputes', 'POST'] as const
}

export function usePostCardDisputes<
  TError = Exclude<Awaited<ReturnType<typeof client.card_disputes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.card_disputes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.card_disputes.post>[0]
      options?: Parameters<typeof client.card_disputes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardDisputesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.card_disputes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.card_disputes.post>[0]
        options?: Parameters<typeof client.card_disputes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.card_disputes.post>[0]
            options?: Parameters<typeof client.card_disputes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.card_disputes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardDisputesCardDisputeIdKey(
  params: Parameters<typeof client.card_disputes>[0],
) {
  return ['card_disputes', '/card_disputes/{card_dispute_id}', params] as const
}

export function useGetCardDisputesCardDisputeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.card_disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.card_disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardDisputesCardDisputeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.card_disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardDisputesCardDisputeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.card_disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.card_disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardDisputesCardDisputeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.card_disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.card_disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardProfilesKey(options?: Parameters<typeof client.card_profiles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['card_profiles', '/card_profiles', keyArgs] as const
}

export function useGetCardProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.card_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.card_profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.card_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.card_profiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.card_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.card_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.card_profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.card_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.card_profiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.card_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCardProfilesKey() {
  return ['card_profiles', '/card_profiles', 'POST'] as const
}

export function usePostCardProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.card_profiles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.card_profiles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.card_profiles.post>[0]
      options?: Parameters<typeof client.card_profiles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.card_profiles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.card_profiles.post>[0]
        options?: Parameters<typeof client.card_profiles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.card_profiles.post>[0]
            options?: Parameters<typeof client.card_profiles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.card_profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardProfilesCardProfileIdKey(
  params: Parameters<typeof client.card_profiles>[0],
) {
  return ['card_profiles', '/card_profiles/{card_profile_id}', params] as const
}

export function useGetCardProfilesCardProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.card_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.card_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardProfilesCardProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.card_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardProfilesCardProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.card_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.card_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardProfilesCardProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.card_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.card_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCardsKey(options?: Parameters<typeof client.cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cards', '/cards', keyArgs] as const
}

export function useGetCards<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCardsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCards<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCardsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCardsKey() {
  return ['cards', '/cards', 'POST'] as const
}

export function usePostCards<
  TError = Exclude<Awaited<ReturnType<typeof client.cards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cards.post>[0]
      options?: Parameters<typeof client.cards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cards.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cards.post>[0]
        options?: Parameters<typeof client.cards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cards.post>[0]
            options?: Parameters<typeof client.cards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsCardIdKey(params: Parameters<typeof client.cards>[0]) {
  return ['cards', '/cards/{card_id}', params] as const
}

export function useGetCardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCardsCardIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCardsCardIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCardsCardIdKey() {
  return ['cards', '/cards/{card_id}', 'PATCH'] as const
}

export function usePatchCardsCardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCardsCardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.cards>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.cards>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.cards>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cards(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCardsCardIdDetailsKey(params: Parameters<typeof client.cards>[0]) {
  return ['cards', '/cards/{card_id}/details', params] as const
}

export function useGetCardsCardIdDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsCardIdDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCardsCardIdDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cards>['details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCardsCardIdDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cards>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cards(params).details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCheckDepositsKey(options?: Parameters<typeof client.check_deposits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['check_deposits', '/check_deposits', keyArgs] as const
}

export function useGetCheckDeposits<
  TError = Exclude<Awaited<ReturnType<typeof client.check_deposits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.check_deposits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.check_deposits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckDepositsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.check_deposits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.check_deposits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCheckDeposits<
  TError = Exclude<Awaited<ReturnType<typeof client.check_deposits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.check_deposits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.check_deposits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckDepositsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.check_deposits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.check_deposits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCheckDepositsKey() {
  return ['check_deposits', '/check_deposits', 'POST'] as const
}

export function usePostCheckDeposits<
  TError = Exclude<Awaited<ReturnType<typeof client.check_deposits.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.check_deposits.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.check_deposits.post>[0]
      options?: Parameters<typeof client.check_deposits.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckDepositsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.check_deposits.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.check_deposits.post>[0]
        options?: Parameters<typeof client.check_deposits.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.check_deposits.post>[0]
            options?: Parameters<typeof client.check_deposits.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.check_deposits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCheckDepositsCheckDepositIdKey(
  params: Parameters<typeof client.check_deposits>[0],
) {
  return ['check_deposits', '/check_deposits/{check_deposit_id}', params] as const
}

export function useGetCheckDepositsCheckDepositId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_deposits>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.check_deposits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckDepositsCheckDepositIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.check_deposits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCheckDepositsCheckDepositId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_deposits>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.check_deposits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckDepositsCheckDepositIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_deposits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.check_deposits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCheckTransfersKey(
  options?: Parameters<typeof client.check_transfers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['check_transfers', '/check_transfers', keyArgs] as const
}

export function useGetCheckTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.check_transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.check_transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.check_transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.check_transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.check_transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCheckTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.check_transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.check_transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.check_transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.check_transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.check_transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCheckTransfersKey() {
  return ['check_transfers', '/check_transfers', 'POST'] as const
}

export function usePostCheckTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.check_transfers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.check_transfers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.check_transfers.post>[0]
      options?: Parameters<typeof client.check_transfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.check_transfers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.check_transfers.post>[0]
        options?: Parameters<typeof client.check_transfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.check_transfers.post>[0]
            options?: Parameters<typeof client.check_transfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.check_transfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCheckTransfersCheckTransferIdKey(
  params: Parameters<typeof client.check_transfers>[0],
) {
  return ['check_transfers', '/check_transfers/{check_transfer_id}', params] as const
}

export function useGetCheckTransfersCheckTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.check_transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckTransfersCheckTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.check_transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCheckTransfersCheckTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.check_transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckTransfersCheckTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.check_transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCheckTransfersCheckTransferIdApproveKey() {
  return ['check_transfers', '/check_transfers/{check_transfer_id}/approve', 'POST'] as const
}

export function usePostCheckTransfersCheckTransferIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['approve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_transfers>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.check_transfers>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.check_transfers>['approve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckTransfersCheckTransferIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_transfers>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.check_transfers>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.check_transfers>['approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.check_transfers>['approve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.check_transfers>['approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .check_transfers(params)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCheckTransfersCheckTransferIdCancelKey() {
  return ['check_transfers', '/check_transfers/{check_transfer_id}/cancel', 'POST'] as const
}

export function usePostCheckTransfersCheckTransferIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_transfers>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.check_transfers>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.check_transfers>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckTransfersCheckTransferIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_transfers>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.check_transfers>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.check_transfers>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.check_transfers>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.check_transfers>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .check_transfers(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCheckTransfersCheckTransferIdStopPaymentKey() {
  return ['check_transfers', '/check_transfers/{check_transfer_id}/stop_payment', 'POST'] as const
}

export function usePostCheckTransfersCheckTransferIdStopPayment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.check_transfers>['stop_payment']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.check_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_transfers>['stop_payment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.check_transfers>['stop_payment']['post']>[0]
        options?: Parameters<ReturnType<typeof client.check_transfers>['stop_payment']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckTransfersCheckTransferIdStopPaymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.check_transfers>['stop_payment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.check_transfers>['stop_payment']['post']>[0]
        options?: Parameters<ReturnType<typeof client.check_transfers>['stop_payment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.check_transfers>['stop_payment']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.check_transfers>['stop_payment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .check_transfers(params)
          .stop_payment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeclinedTransactionsKey(
  options?: Parameters<typeof client.declined_transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['declined_transactions', '/declined_transactions', keyArgs] as const
}

export function useGetDeclinedTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.declined_transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.declined_transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.declined_transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeclinedTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.declined_transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.declined_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeclinedTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.declined_transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.declined_transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.declined_transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeclinedTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.declined_transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.declined_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeclinedTransactionsDeclinedTransactionIdKey(
  params: Parameters<typeof client.declined_transactions>[0],
) {
  return [
    'declined_transactions',
    '/declined_transactions/{declined_transaction_id}',
    params,
  ] as const
}

export function useGetDeclinedTransactionsDeclinedTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.declined_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.declined_transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeclinedTransactionsDeclinedTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.declined_transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeclinedTransactionsDeclinedTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.declined_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.declined_transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeclinedTransactionsDeclinedTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.declined_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.declined_transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDigitalWalletTokensKey(
  options?: Parameters<typeof client.digital_wallet_tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['digital_wallet_tokens', '/digital_wallet_tokens', keyArgs] as const
}

export function useGetDigitalWalletTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.digital_wallet_tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDigitalWalletTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.digital_wallet_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDigitalWalletTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.digital_wallet_tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDigitalWalletTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.digital_wallet_tokens.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.digital_wallet_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDigitalWalletTokensDigitalWalletTokenIdKey(
  params: Parameters<typeof client.digital_wallet_tokens>[0],
) {
  return [
    'digital_wallet_tokens',
    '/digital_wallet_tokens/{digital_wallet_token_id}',
    params,
  ] as const
}

export function useGetDigitalWalletTokensDigitalWalletTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.digital_wallet_tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.digital_wallet_tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDigitalWalletTokensDigitalWalletTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.digital_wallet_tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDigitalWalletTokensDigitalWalletTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.digital_wallet_tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.digital_wallet_tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDigitalWalletTokensDigitalWalletTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.digital_wallet_tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.digital_wallet_tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentsKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function useGetDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentsDocumentIdKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{document_id}', params] as const
}

export function useGetDocumentsDocumentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsDocumentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesKey(options?: Parameters<typeof client.entities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities', keyArgs] as const
}

export function useGetEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEntitiesKey() {
  return ['entities', '/entities', 'POST'] as const
}

export function usePostEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.entities.post>[0]
      options?: Parameters<typeof client.entities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.entities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.entities.post>[0]
        options?: Parameters<typeof client.entities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.entities.post>[0]
            options?: Parameters<typeof client.entities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.entities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEntitiesEntityIdKey(params: Parameters<typeof client.entities>[0]) {
  return ['entities', '/entities/{entity_id}', params] as const
}

export function useGetEntitiesEntityId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.entities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesEntityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesEntityId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.entities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesEntityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEntitiesEntityIdSupplementalDocumentsKey() {
  return ['entities', '/entities/{entity_id}/supplemental_documents', 'POST'] as const
}

export function usePostEntitiesEntityIdSupplementalDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.entities>['supplemental_documents']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities>['supplemental_documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.entities>['supplemental_documents']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.entities>['supplemental_documents']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEntitiesEntityIdSupplementalDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities>['supplemental_documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.entities>['supplemental_documents']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.entities>['supplemental_documents']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.entities>['supplemental_documents']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.entities>['supplemental_documents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .entities(params)
          .supplemental_documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventSubscriptionsKey(
  options?: Parameters<typeof client.event_subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['event_subscriptions', '/event_subscriptions', keyArgs] as const
}

export function useGetEventSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.event_subscriptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.event_subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.event_subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.event_subscriptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.event_subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.event_subscriptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.event_subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.event_subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.event_subscriptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.event_subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEventSubscriptionsKey() {
  return ['event_subscriptions', '/event_subscriptions', 'POST'] as const
}

export function usePostEventSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.event_subscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.event_subscriptions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.event_subscriptions.post>[0]
      options?: Parameters<typeof client.event_subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.event_subscriptions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.event_subscriptions.post>[0]
        options?: Parameters<typeof client.event_subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.event_subscriptions.post>[0]
            options?: Parameters<typeof client.event_subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.event_subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventSubscriptionsEventSubscriptionIdKey(
  params: Parameters<typeof client.event_subscriptions>[0],
) {
  return ['event_subscriptions', '/event_subscriptions/{event_subscription_id}', params] as const
}

export function useGetEventSubscriptionsEventSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event_subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.event_subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventSubscriptionsEventSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.event_subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventSubscriptionsEventSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event_subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.event_subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventSubscriptionsEventSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.event_subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchEventSubscriptionsEventSubscriptionIdKey() {
  return ['event_subscriptions', '/event_subscriptions/{event_subscription_id}', 'PATCH'] as const
}

export function usePatchEventSubscriptionsEventSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.event_subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.event_subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.event_subscriptions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEventSubscriptionsEventSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.event_subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.event_subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.event_subscriptions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.event_subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.event_subscriptions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .event_subscriptions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventsKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function useGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventsEventIdKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{event_id}', params] as const
}

export function useGetEventsEventId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsEventId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExternalAccountsKey(
  options?: Parameters<typeof client.external_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['external_accounts', '/external_accounts', keyArgs] as const
}

export function useGetExternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.external_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.external_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.external_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExternalAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.external_accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.external_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.external_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.external_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.external_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExternalAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.external_accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.external_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostExternalAccountsKey() {
  return ['external_accounts', '/external_accounts', 'POST'] as const
}

export function usePostExternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.external_accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.external_accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.external_accounts.post>[0]
      options?: Parameters<typeof client.external_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExternalAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.external_accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.external_accounts.post>[0]
        options?: Parameters<typeof client.external_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.external_accounts.post>[0]
            options?: Parameters<typeof client.external_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.external_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExternalAccountsExternalAccountIdKey(
  params: Parameters<typeof client.external_accounts>[0],
) {
  return ['external_accounts', '/external_accounts/{external_account_id}', params] as const
}

export function useGetExternalAccountsExternalAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.external_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.external_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExternalAccountsExternalAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.external_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExternalAccountsExternalAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.external_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.external_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExternalAccountsExternalAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.external_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.external_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchExternalAccountsExternalAccountIdKey() {
  return ['external_accounts', '/external_accounts/{external_account_id}', 'PATCH'] as const
}

export function usePatchExternalAccountsExternalAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.external_accounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.external_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.external_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.external_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.external_accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchExternalAccountsExternalAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.external_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.external_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.external_accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.external_accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.external_accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.external_accounts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesKey(options?: Parameters<typeof client.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files', keyArgs] as const
}

export function useGetFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.files.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFilesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.files.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFilesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFilesKey() {
  return ['files', '/files', 'POST'] as const
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.files.post>[0]
        options?: Parameters<typeof client.files.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.files.post>[0]
            options?: Parameters<typeof client.files.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesFileIdKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}', params] as const
}

export function useGetFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFilesFileIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFilesFileIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsCurrentKey() {
  return ['groups', '/groups/current'] as const
}

export function useGetGroupsCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.current.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.current.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.groups.current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsCurrentKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.groups.current.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.current.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.current.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.groups.current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsCurrentKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.groups.current.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInboundAchTransferReturnsKey(
  options?: Parameters<typeof client.inbound_ach_transfer_returns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbound_ach_transfer_returns', '/inbound_ach_transfer_returns', keyArgs] as const
}

export function useGetInboundAchTransferReturns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.inbound_ach_transfer_returns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundAchTransferReturnsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound_ach_transfer_returns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInboundAchTransferReturns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.inbound_ach_transfer_returns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundAchTransferReturnsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound_ach_transfer_returns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInboundAchTransferReturnsKey() {
  return ['inbound_ach_transfer_returns', '/inbound_ach_transfer_returns', 'POST'] as const
}

export function usePostInboundAchTransferReturns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.inbound_ach_transfer_returns.post>[0]
      options?: Parameters<typeof client.inbound_ach_transfer_returns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInboundAchTransferReturnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.inbound_ach_transfer_returns.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.inbound_ach_transfer_returns.post>[0]
        options?: Parameters<typeof client.inbound_ach_transfer_returns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.inbound_ach_transfer_returns.post>[0]
            options?: Parameters<typeof client.inbound_ach_transfer_returns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.inbound_ach_transfer_returns.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInboundAchTransferReturnsInboundAchTransferReturnIdKey(
  params: Parameters<typeof client.inbound_ach_transfer_returns>[0],
) {
  return [
    'inbound_ach_transfer_returns',
    '/inbound_ach_transfer_returns/{inbound_ach_transfer_return_id}',
    params,
  ] as const
}

export function useGetInboundAchTransferReturnsInboundAchTransferReturnId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound_ach_transfer_returns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundAchTransferReturnsInboundAchTransferReturnIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound_ach_transfer_returns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInboundAchTransferReturnsInboundAchTransferReturnId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound_ach_transfer_returns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundAchTransferReturnsInboundAchTransferReturnIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound_ach_transfer_returns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound_ach_transfer_returns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInboundWireDrawdownRequestsKey(
  options?: Parameters<typeof client.inbound_wire_drawdown_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbound_wire_drawdown_requests', '/inbound_wire_drawdown_requests', keyArgs] as const
}

export function useGetInboundWireDrawdownRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.inbound_wire_drawdown_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundWireDrawdownRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound_wire_drawdown_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInboundWireDrawdownRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.inbound_wire_drawdown_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundWireDrawdownRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.inbound_wire_drawdown_requests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound_wire_drawdown_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInboundWireDrawdownRequestsInboundWireDrawdownRequestIdKey(
  params: Parameters<typeof client.inbound_wire_drawdown_requests>[0],
) {
  return [
    'inbound_wire_drawdown_requests',
    '/inbound_wire_drawdown_requests/{inbound_wire_drawdown_request_id}',
    params,
  ] as const
}

export function useGetInboundWireDrawdownRequestsInboundWireDrawdownRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound_wire_drawdown_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundWireDrawdownRequestsInboundWireDrawdownRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .inbound_wire_drawdown_requests(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInboundWireDrawdownRequestsInboundWireDrawdownRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound_wire_drawdown_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundWireDrawdownRequestsInboundWireDrawdownRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound_wire_drawdown_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .inbound_wire_drawdown_requests(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLimitsKey(options?: Parameters<typeof client.limits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['limits', '/limits', keyArgs] as const
}

export function useGetLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.limits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.limits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.limits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLimitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.limits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.limits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.limits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.limits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLimitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.limits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLimitsKey() {
  return ['limits', '/limits', 'POST'] as const
}

export function usePostLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.limits.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.limits.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.limits.post>[0]
      options?: Parameters<typeof client.limits.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.limits.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.limits.post>[0]
        options?: Parameters<typeof client.limits.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.limits.post>[0]
            options?: Parameters<typeof client.limits.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.limits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLimitsLimitIdKey(params: Parameters<typeof client.limits>[0]) {
  return ['limits', '/limits/{limit_id}', params] as const
}

export function useGetLimitsLimitId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.limits>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.limits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLimitsLimitIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.limits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLimitsLimitId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.limits>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.limits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLimitsLimitIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.limits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.limits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchLimitsLimitIdKey() {
  return ['limits', '/limits/{limit_id}', 'PATCH'] as const
}

export function usePatchLimitsLimitId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.limits>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.limits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.limits>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.limits>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.limits>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLimitsLimitIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.limits>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.limits>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.limits>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.limits>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.limits>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.limits(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauthConnectionsKey(
  options?: Parameters<typeof client.oauth_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth_connections', '/oauth_connections', keyArgs] as const
}

export function useGetOauthConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oauth_connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oauth_connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauthConnectionsOauthConnectionIdKey(
  params: Parameters<typeof client.oauth_connections>[0],
) {
  return ['oauth_connections', '/oauth_connections/{oauth_connection_id}', params] as const
}

export function useGetOauthConnectionsOauthConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.oauth_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthConnectionsOauthConnectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthConnectionsOauthConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.oauth_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthConnectionsOauthConnectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPendingTransactionsKey(
  options?: Parameters<typeof client.pending_transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pending_transactions', '/pending_transactions', keyArgs] as const
}

export function useGetPendingTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.pending_transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pending_transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.pending_transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPendingTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.pending_transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pending_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPendingTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.pending_transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pending_transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.pending_transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPendingTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.pending_transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pending_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPendingTransactionsPendingTransactionIdKey(
  params: Parameters<typeof client.pending_transactions>[0],
) {
  return ['pending_transactions', '/pending_transactions/{pending_transaction_id}', params] as const
}

export function useGetPendingTransactionsPendingTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pending_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pending_transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPendingTransactionsPendingTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pending_transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPendingTransactionsPendingTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pending_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pending_transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPendingTransactionsPendingTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pending_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pending_transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRealTimeDecisionsRealTimeDecisionIdKey(
  params: Parameters<typeof client.real_time_decisions>[0],
) {
  return ['real_time_decisions', '/real_time_decisions/{real_time_decision_id}', params] as const
}

export function useGetRealTimeDecisionsRealTimeDecisionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.real_time_decisions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.real_time_decisions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRealTimeDecisionsRealTimeDecisionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.real_time_decisions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRealTimeDecisionsRealTimeDecisionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.real_time_decisions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.real_time_decisions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRealTimeDecisionsRealTimeDecisionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.real_time_decisions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRealTimeDecisionsRealTimeDecisionIdActionKey() {
  return [
    'real_time_decisions',
    '/real_time_decisions/{real_time_decision_id}/action',
    'POST',
  ] as const
}

export function usePostRealTimeDecisionsRealTimeDecisionIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['action']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.real_time_decisions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['action']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.real_time_decisions>['action']['post']>[0]
        options?: Parameters<ReturnType<typeof client.real_time_decisions>['action']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRealTimeDecisionsRealTimeDecisionIdActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.real_time_decisions>['action']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.real_time_decisions>['action']['post']>[0]
        options?: Parameters<ReturnType<typeof client.real_time_decisions>['action']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.real_time_decisions>['action']['post']>[0]
            options?: Parameters<ReturnType<typeof client.real_time_decisions>['action']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .real_time_decisions(params)
          .action.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoutingNumbersKey(options: Parameters<typeof client.routing_numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['routing_numbers', '/routing_numbers', keyArgs] as const
}

export function useGetRoutingNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.routing_numbers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.routing_numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.routing_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.routing_numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.routing_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoutingNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.routing_numbers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.routing_numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.routing_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.routing_numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.routing_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSimulationsAccountStatementsKey() {
  return ['simulations', '/simulations/account_statements', 'POST'] as const
}

export function usePostSimulationsAccountStatements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.account_statements.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.simulations.account_statements.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.simulations.account_statements.post>[0]
      options?: Parameters<typeof client.simulations.account_statements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsAccountStatementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.simulations.account_statements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.simulations.account_statements.post>[0]
        options?: Parameters<typeof client.simulations.account_statements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.simulations.account_statements.post>[0]
            options?: Parameters<typeof client.simulations.account_statements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations.account_statements.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsAccountTransfersAccountTransferIdCompleteKey() {
  return [
    'simulations',
    '/simulations/account_transfers/{account_transfer_id}/complete',
    'POST',
  ] as const
}

export function usePostSimulationsAccountTransfersAccountTransferIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.account_transfers>['complete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.account_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.simulations.account_transfers>['complete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.simulations.account_transfers>['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.account_transfers>['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsAccountTransfersAccountTransferIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.simulations.account_transfers>['complete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.simulations.account_transfers>['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.account_transfers>['complete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.simulations.account_transfers>['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.account_transfers>['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .account_transfers(params)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsAchTransfersAchTransferIdReturnKey() {
  return ['simulations', '/simulations/ach_transfers/{ach_transfer_id}/return', 'POST'] as const
}

export function usePostSimulationsAchTransfersAchTransferIdReturn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.ach_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.ach_transfers>['return']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsAchTransfersAchTransferIdReturnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.simulations.ach_transfers>['return']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.ach_transfers>['return']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.simulations.ach_transfers>['return']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.ach_transfers>['return']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .ach_transfers(params)
          .return.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsAchTransfersAchTransferIdSubmitKey() {
  return ['simulations', '/simulations/ach_transfers/{ach_transfer_id}/submit', 'POST'] as const
}

export function usePostSimulationsAchTransfersAchTransferIdSubmit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.ach_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.ach_transfers>['submit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsAchTransfersAchTransferIdSubmitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.ach_transfers>['submit']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.ach_transfers>['submit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.simulations.ach_transfers>['submit']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.ach_transfers>['submit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .ach_transfers(params)
          .submit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsCardAuthorizationsKey() {
  return ['simulations', '/simulations/card_authorizations', 'POST'] as const
}

export function usePostSimulationsCardAuthorizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.card_authorizations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.simulations.card_authorizations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.simulations.card_authorizations.post>[0]
      options?: Parameters<typeof client.simulations.card_authorizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsCardAuthorizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.simulations.card_authorizations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.simulations.card_authorizations.post>[0]
        options?: Parameters<typeof client.simulations.card_authorizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.simulations.card_authorizations.post>[0]
            options?: Parameters<typeof client.simulations.card_authorizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations.card_authorizations.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsCardDisputesCardDisputeIdActionKey() {
  return ['simulations', '/simulations/card_disputes/{card_dispute_id}/action', 'POST'] as const
}

export function usePostSimulationsCardDisputesCardDisputeIdAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.card_disputes>['action']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.card_disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.card_disputes>['action']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.simulations.card_disputes>['action']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.card_disputes>['action']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsCardDisputesCardDisputeIdActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.card_disputes>['action']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.simulations.card_disputes>['action']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.card_disputes>['action']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.simulations.card_disputes>['action']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.card_disputes>['action']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .card_disputes(params)
          .action.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsCardRefundsKey() {
  return ['simulations', '/simulations/card_refunds', 'POST'] as const
}

export function usePostSimulationsCardRefunds<
  TError = Exclude<Awaited<ReturnType<typeof client.simulations.card_refunds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.simulations.card_refunds.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.simulations.card_refunds.post>[0]
      options?: Parameters<typeof client.simulations.card_refunds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsCardRefundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.simulations.card_refunds.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.simulations.card_refunds.post>[0]
        options?: Parameters<typeof client.simulations.card_refunds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.simulations.card_refunds.post>[0]
            options?: Parameters<typeof client.simulations.card_refunds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations.card_refunds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsCardSettlementsKey() {
  return ['simulations', '/simulations/card_settlements', 'POST'] as const
}

export function usePostSimulationsCardSettlements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.card_settlements.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.simulations.card_settlements.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.simulations.card_settlements.post>[0]
      options?: Parameters<typeof client.simulations.card_settlements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsCardSettlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.simulations.card_settlements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.simulations.card_settlements.post>[0]
        options?: Parameters<typeof client.simulations.card_settlements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.simulations.card_settlements.post>[0]
            options?: Parameters<typeof client.simulations.card_settlements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations.card_settlements.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsCheckDepositsCheckDepositIdRejectKey() {
  return ['simulations', '/simulations/check_deposits/{check_deposit_id}/reject', 'POST'] as const
}

export function usePostSimulationsCheckDepositsCheckDepositIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_deposits>['reject']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.check_deposits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.check_deposits>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.check_deposits>['reject']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.check_deposits>['reject']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsCheckDepositsCheckDepositIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.check_deposits>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.check_deposits>['reject']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.check_deposits>['reject']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.simulations.check_deposits>['reject']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.check_deposits>['reject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .check_deposits(params)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsCheckDepositsCheckDepositIdReturnKey() {
  return ['simulations', '/simulations/check_deposits/{check_deposit_id}/return', 'POST'] as const
}

export function usePostSimulationsCheckDepositsCheckDepositIdReturn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_deposits>['return']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.check_deposits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.check_deposits>['return']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.check_deposits>['return']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.check_deposits>['return']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsCheckDepositsCheckDepositIdReturnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.check_deposits>['return']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.check_deposits>['return']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.check_deposits>['return']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.simulations.check_deposits>['return']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.check_deposits>['return']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .check_deposits(params)
          .return.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsCheckDepositsCheckDepositIdSubmitKey() {
  return ['simulations', '/simulations/check_deposits/{check_deposit_id}/submit', 'POST'] as const
}

export function usePostSimulationsCheckDepositsCheckDepositIdSubmit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_deposits>['submit']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.check_deposits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.check_deposits>['submit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.check_deposits>['submit']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.check_deposits>['submit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsCheckDepositsCheckDepositIdSubmitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.check_deposits>['submit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.check_deposits>['submit']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.check_deposits>['submit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.simulations.check_deposits>['submit']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.check_deposits>['submit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .check_deposits(params)
          .submit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsCheckTransfersCheckTransferIdDepositKey() {
  return [
    'simulations',
    '/simulations/check_transfers/{check_transfer_id}/deposit',
    'POST',
  ] as const
}

export function usePostSimulationsCheckTransfersCheckTransferIdDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_transfers>['deposit']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.check_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.simulations.check_transfers>['deposit']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.simulations.check_transfers>['deposit']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.check_transfers>['deposit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsCheckTransfersCheckTransferIdDepositKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.simulations.check_transfers>['deposit']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.simulations.check_transfers>['deposit']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.check_transfers>['deposit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.simulations.check_transfers>['deposit']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.check_transfers>['deposit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .check_transfers(params)
          .deposit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsCheckTransfersCheckTransferIdMailKey() {
  return ['simulations', '/simulations/check_transfers/{check_transfer_id}/mail', 'POST'] as const
}

export function usePostSimulationsCheckTransfersCheckTransferIdMail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.check_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.check_transfers>['mail']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsCheckTransfersCheckTransferIdMailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.check_transfers>['mail']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.check_transfers>['mail']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.simulations.check_transfers>['mail']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.check_transfers>['mail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .check_transfers(params)
          .mail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsDigitalWalletTokenRequestsKey() {
  return ['simulations', '/simulations/digital_wallet_token_requests', 'POST'] as const
}

export function usePostSimulationsDigitalWalletTokenRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.digital_wallet_token_requests.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.simulations.digital_wallet_token_requests.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.simulations.digital_wallet_token_requests.post>[0]
      options?: Parameters<typeof client.simulations.digital_wallet_token_requests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsDigitalWalletTokenRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.simulations.digital_wallet_token_requests.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.simulations.digital_wallet_token_requests.post>[0]
        options?: Parameters<typeof client.simulations.digital_wallet_token_requests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.simulations.digital_wallet_token_requests.post>[0]
            options?: Parameters<typeof client.simulations.digital_wallet_token_requests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations.digital_wallet_token_requests.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsDocumentsKey() {
  return ['simulations', '/simulations/documents', 'POST'] as const
}

export function usePostSimulationsDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.simulations.documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.simulations.documents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.simulations.documents.post>[0]
      options?: Parameters<typeof client.simulations.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.simulations.documents.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.simulations.documents.post>[0]
        options?: Parameters<typeof client.simulations.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.simulations.documents.post>[0]
            options?: Parameters<typeof client.simulations.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations.documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsInboundAchTransfersKey() {
  return ['simulations', '/simulations/inbound_ach_transfers', 'POST'] as const
}

export function usePostSimulationsInboundAchTransfers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.inbound_ach_transfers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.simulations.inbound_ach_transfers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.simulations.inbound_ach_transfers.post>[0]
      options?: Parameters<typeof client.simulations.inbound_ach_transfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsInboundAchTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.simulations.inbound_ach_transfers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.simulations.inbound_ach_transfers.post>[0]
        options?: Parameters<typeof client.simulations.inbound_ach_transfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.simulations.inbound_ach_transfers.post>[0]
            options?: Parameters<typeof client.simulations.inbound_ach_transfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations.inbound_ach_transfers.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsInboundRealTimePaymentsTransfersKey() {
  return ['simulations', '/simulations/inbound_real_time_payments_transfers', 'POST'] as const
}

export function usePostSimulationsInboundRealTimePaymentsTransfers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.simulations.inbound_real_time_payments_transfers.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.simulations.inbound_real_time_payments_transfers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.simulations.inbound_real_time_payments_transfers.post>[0]
      options?: Parameters<typeof client.simulations.inbound_real_time_payments_transfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsInboundRealTimePaymentsTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.simulations.inbound_real_time_payments_transfers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.simulations.inbound_real_time_payments_transfers.post>[0]
        options?: Parameters<typeof client.simulations.inbound_real_time_payments_transfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.simulations.inbound_real_time_payments_transfers.post>[0]
            options?: Parameters<
              typeof client.simulations.inbound_real_time_payments_transfers.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations.inbound_real_time_payments_transfers.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsInboundWireDrawdownRequestsKey() {
  return ['simulations', '/simulations/inbound_wire_drawdown_requests', 'POST'] as const
}

export function usePostSimulationsInboundWireDrawdownRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.inbound_wire_drawdown_requests.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.simulations.inbound_wire_drawdown_requests.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.simulations.inbound_wire_drawdown_requests.post>[0]
      options?: Parameters<typeof client.simulations.inbound_wire_drawdown_requests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsInboundWireDrawdownRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.simulations.inbound_wire_drawdown_requests.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.simulations.inbound_wire_drawdown_requests.post>[0]
        options?: Parameters<typeof client.simulations.inbound_wire_drawdown_requests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.simulations.inbound_wire_drawdown_requests.post>[0]
            options?: Parameters<typeof client.simulations.inbound_wire_drawdown_requests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations.inbound_wire_drawdown_requests.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsInboundWireTransfersKey() {
  return ['simulations', '/simulations/inbound_wire_transfers', 'POST'] as const
}

export function usePostSimulationsInboundWireTransfers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.simulations.inbound_wire_transfers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.simulations.inbound_wire_transfers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.simulations.inbound_wire_transfers.post>[0]
      options?: Parameters<typeof client.simulations.inbound_wire_transfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsInboundWireTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.simulations.inbound_wire_transfers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.simulations.inbound_wire_transfers.post>[0]
        options?: Parameters<typeof client.simulations.inbound_wire_transfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.simulations.inbound_wire_transfers.post>[0]
            options?: Parameters<typeof client.simulations.inbound_wire_transfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations.inbound_wire_transfers.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsWireTransfersWireTransferIdReverseKey() {
  return ['simulations', '/simulations/wire_transfers/{wire_transfer_id}/reverse', 'POST'] as const
}

export function usePostSimulationsWireTransfersWireTransferIdReverse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.wire_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsWireTransfersWireTransferIdReverseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.wire_transfers>['reverse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .wire_transfers(params)
          .reverse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimulationsWireTransfersWireTransferIdSubmitKey() {
  return ['simulations', '/simulations/wire_transfers/{wire_transfer_id}/submit', 'POST'] as const
}

export function usePostSimulationsWireTransfersWireTransferIdSubmit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.simulations.wire_transfers>['submit']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.simulations.wire_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.wire_transfers>['submit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.wire_transfers>['submit']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.wire_transfers>['submit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimulationsWireTransfersWireTransferIdSubmitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.simulations.wire_transfers>['submit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.simulations.wire_transfers>['submit']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.simulations.wire_transfers>['submit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.simulations.wire_transfers>['submit']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.simulations.wire_transfers>['submit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.simulations
          .wire_transfers(params)
          .submit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransactionsKey(options?: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function useGetTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTransactionsTransactionIdKey(
  params: Parameters<typeof client.transactions>[0],
) {
  return ['transactions', '/transactions/{transaction_id}', params] as const
}

export function useGetTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionsTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWireDrawdownRequestsKey(
  options?: Parameters<typeof client.wire_drawdown_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wire_drawdown_requests', '/wire_drawdown_requests', keyArgs] as const
}

export function useGetWireDrawdownRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wire_drawdown_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWireDrawdownRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wire_drawdown_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWireDrawdownRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wire_drawdown_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWireDrawdownRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wire_drawdown_requests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wire_drawdown_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWireDrawdownRequestsKey() {
  return ['wire_drawdown_requests', '/wire_drawdown_requests', 'POST'] as const
}

export function usePostWireDrawdownRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.wire_drawdown_requests.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wire_drawdown_requests.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wire_drawdown_requests.post>[0]
      options?: Parameters<typeof client.wire_drawdown_requests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWireDrawdownRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wire_drawdown_requests.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wire_drawdown_requests.post>[0]
        options?: Parameters<typeof client.wire_drawdown_requests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wire_drawdown_requests.post>[0]
            options?: Parameters<typeof client.wire_drawdown_requests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wire_drawdown_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWireDrawdownRequestsWireDrawdownRequestIdKey(
  params: Parameters<typeof client.wire_drawdown_requests>[0],
) {
  return [
    'wire_drawdown_requests',
    '/wire_drawdown_requests/{wire_drawdown_request_id}',
    params,
  ] as const
}

export function useGetWireDrawdownRequestsWireDrawdownRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_drawdown_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wire_drawdown_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWireDrawdownRequestsWireDrawdownRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wire_drawdown_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWireDrawdownRequestsWireDrawdownRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_drawdown_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wire_drawdown_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWireDrawdownRequestsWireDrawdownRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_drawdown_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wire_drawdown_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWireTransfersKey(options?: Parameters<typeof client.wire_transfers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wire_transfers', '/wire_transfers', keyArgs] as const
}

export function useGetWireTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.wire_transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wire_transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wire_transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWireTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.wire_transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wire_transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWireTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.wire_transfers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wire_transfers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wire_transfers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWireTransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.wire_transfers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wire_transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWireTransfersKey() {
  return ['wire_transfers', '/wire_transfers', 'POST'] as const
}

export function usePostWireTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.wire_transfers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wire_transfers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wire_transfers.post>[0]
      options?: Parameters<typeof client.wire_transfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWireTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wire_transfers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wire_transfers.post>[0]
        options?: Parameters<typeof client.wire_transfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wire_transfers.post>[0]
            options?: Parameters<typeof client.wire_transfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wire_transfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWireTransfersWireTransferIdKey(
  params: Parameters<typeof client.wire_transfers>[0],
) {
  return ['wire_transfers', '/wire_transfers/{wire_transfer_id}', params] as const
}

export function useGetWireTransfersWireTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wire_transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWireTransfersWireTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wire_transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWireTransfersWireTransferId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_transfers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wire_transfers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWireTransfersWireTransferIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wire_transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWireTransfersWireTransferIdApproveKey() {
  return ['wire_transfers', '/wire_transfers/{wire_transfer_id}/approve', 'POST'] as const
}

export function usePostWireTransfersWireTransferIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['approve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wire_transfers>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wire_transfers>['approve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWireTransfersWireTransferIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wire_transfers>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wire_transfers>['approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wire_transfers>['approve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wire_transfers>['approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .wire_transfers(params)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWireTransfersWireTransferIdCancelKey() {
  return ['wire_transfers', '/wire_transfers/{wire_transfer_id}/cancel', 'POST'] as const
}

export function usePostWireTransfersWireTransferIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wire_transfers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wire_transfers>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wire_transfers>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWireTransfersWireTransferIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wire_transfers>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wire_transfers>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wire_transfers>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wire_transfers>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wire_transfers>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .wire_transfers(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
