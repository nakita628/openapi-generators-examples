import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGiftcardsKey() {
  return ['giftcards'] as const
}

export function getPostGiftcardsKey() {
  return ['giftcards', '/giftcards', 'POST'] as const
}

export function usePostGiftcards<
  TError = Exclude<Awaited<ReturnType<typeof client.giftcards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.giftcards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.giftcards.post>[0]
      options: Parameters<typeof client.giftcards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGiftcardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.giftcards.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.giftcards.post>[0]
        options: Parameters<typeof client.giftcards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.giftcards.post>[0]
            options: Parameters<typeof client.giftcards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.giftcards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGiftcardsSearchKey() {
  return ['giftcards', '/giftcards/_search', 'POST'] as const
}

export function usePostGiftcardsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.giftcards._search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.giftcards._search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.giftcards._search.post>[0]
      options: Parameters<typeof client.giftcards._search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGiftcardsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.giftcards._search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.giftcards._search.post>[0]
        options: Parameters<typeof client.giftcards._search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.giftcards._search.post>[0]
            options: Parameters<typeof client.giftcards._search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.giftcards._search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGiftcardsGiftCardIDKey(params: Parameters<typeof client.giftcards>[0]) {
  return ['giftcards', '/giftcards/{giftCardID}', params] as const
}

export function useGetGiftcardsGiftCardID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.giftcards>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.giftcards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.giftcards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardsGiftCardID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.giftcards>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.giftcards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.giftcards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGiftcardsGiftCardIDTransactionsKey(
  params: Parameters<typeof client.giftcards>[0],
) {
  return ['giftcards', '/giftcards/{giftCardID}/transactions', params] as const
}

export function useGetGiftcardsGiftCardIDTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.giftcards>['transactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDTransactionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.giftcards(params).transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardsGiftCardIDTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.giftcards>['transactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDTransactionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.giftcards(params).transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGiftcardsGiftCardIDTransactionsKey() {
  return ['giftcards', '/giftcards/{giftCardID}/transactions', 'POST'] as const
}

export function usePostGiftcardsGiftCardIDTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.giftcards>['transactions']['post']>[0]
        options: Parameters<ReturnType<typeof client.giftcards>['transactions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGiftcardsGiftCardIDTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.giftcards>['transactions']['post']>[0]
        options: Parameters<ReturnType<typeof client.giftcards>['transactions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.giftcards>['transactions']['post']>[0]
            options: Parameters<ReturnType<typeof client.giftcards>['transactions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .giftcards(params)
          .transactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGiftcardsGiftCardIDTransactionsTransactionIDKey(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}',
    params,
    params2,
  ] as const
}

export function useGetGiftcardsGiftCardIDTransactionsTransactionID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDTransactionsTransactionIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcards(params)
          .transactions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardsGiftCardIDTransactionsTransactionID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDTransactionsTransactionIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcards(params)
          .transactions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationKey(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/authorization',
    params,
    params2,
  ] as const
}

export function useGetGiftcardsGiftCardIDTransactionsTransactionIDAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcards(params)
          .transactions(params2)
          .authorization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardsGiftCardIDTransactionsTransactionIDAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcards(params)
          .transactions(params2)
          .authorization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGiftcardsGiftCardIDTransactionsTransactionIDCancellationsKey(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/cancellations',
    params,
    params2,
  ] as const
}

export function useGetGiftcardsGiftCardIDTransactionsTransactionIDCancellations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDTransactionsTransactionIDCancellationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcards(params)
          .transactions(params2)
          .cancellations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardsGiftCardIDTransactionsTransactionIDCancellations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDTransactionsTransactionIDCancellationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcards(params)
          .transactions(params2)
          .cancellations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGiftcardsGiftCardIDTransactionsTransactionIDCancellationsKey() {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/cancellations',
    'POST',
  ] as const
}

export function usePostGiftcardsGiftCardIDTransactionsTransactionIDCancellations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGiftcardsGiftCardIDTransactionsTransactionIDCancellationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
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
              ReturnType<
                ReturnType<typeof client.giftcards>['transactions']
              >['cancellations']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.giftcards>['transactions']
              >['cancellations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .giftcards(params)
          .transactions(params2)
          .cancellations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGiftcardsGiftCardIDTransactionsTransactionIDSettlementsKey(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/settlements',
    params,
    params2,
  ] as const
}

export function useGetGiftcardsGiftCardIDTransactionsTransactionIDSettlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDTransactionsTransactionIDSettlementsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcards(params)
          .transactions(params2)
          .settlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardsGiftCardIDTransactionsTransactionIDSettlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardsGiftCardIDTransactionsTransactionIDSettlementsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcards(params)
          .transactions(params2)
          .settlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGiftcardsGiftCardIDTransactionsTransactionIDSettlementsKey() {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/settlements',
    'POST',
  ] as const
}

export function usePostGiftcardsGiftCardIDTransactionsTransactionIDSettlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGiftcardsGiftCardIDTransactionsTransactionIDSettlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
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
              ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .giftcards(params)
          .transactions(params2)
          .settlements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
