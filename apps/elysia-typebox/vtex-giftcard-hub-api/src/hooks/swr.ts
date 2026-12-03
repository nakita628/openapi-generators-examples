import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGiftcardprovidersKey() {
  return ['giftcardproviders'] as const
}

export function getGetGiftcardprovidersKey() {
  return ['giftcardproviders', '/giftcardproviders'] as const
}

export function useGetGiftcardproviders<
  TError = Exclude<Awaited<ReturnType<typeof client.giftcardproviders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.giftcardproviders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.giftcardproviders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGiftcardprovidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.giftcardproviders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.giftcardproviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardproviders<
  TError = Exclude<Awaited<ReturnType<typeof client.giftcardproviders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.giftcardproviders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.giftcardproviders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGiftcardprovidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.giftcardproviders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.giftcardproviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGiftcardprovidersGiftCardProviderIDKey() {
  return ['giftcardproviders', '/giftcardproviders/{giftCardProviderID}', 'PUT'] as const
}

export function usePutGiftcardprovidersGiftCardProviderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.giftcardproviders>['put']>[0]
        options: Parameters<ReturnType<typeof client.giftcardproviders>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGiftcardprovidersGiftCardProviderIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.giftcardproviders>['put']>[0]
        options: Parameters<ReturnType<typeof client.giftcardproviders>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.giftcardproviders>['put']>[0]
            options: Parameters<ReturnType<typeof client.giftcardproviders>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.giftcardproviders(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGiftcardprovidersGiftCardProviderIDKey() {
  return ['giftcardproviders', '/giftcardproviders/{giftCardProviderID}', 'DELETE'] as const
}

export function useDeleteGiftcardprovidersGiftCardProviderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.giftcardproviders>['delete']>[0]
        options: Parameters<ReturnType<typeof client.giftcardproviders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGiftcardprovidersGiftCardProviderIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.giftcardproviders>['delete']>[0]
        options: Parameters<ReturnType<typeof client.giftcardproviders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.giftcardproviders>['delete']>[0]
            options: Parameters<ReturnType<typeof client.giftcardproviders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.giftcardproviders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsKey() {
  return ['giftcardproviders', '/giftcardproviders/{giftCardProviderID}/giftcards', 'POST'] as const
}

export function usePostGiftcardprovidersGiftCardProviderIDGiftcards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>[0]
        options: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGiftcardprovidersGiftCardProviderIDGiftcardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>[0]
        options: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>[0]
            options: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsSearchKey() {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/_search',
    'POST',
  ] as const
}

export function usePostGiftcardprovidersGiftCardProviderIDGiftcardsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGiftcardprovidersGiftCardProviderIDGiftcardsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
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
              ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards._search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}',
    params,
    params2,
  ] as const
}

export function useGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions',
    params,
    params2,
  ] as const
}

export function useGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.giftcardproviders>['giftcards']
            >['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.giftcardproviders>['giftcards']
            >['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.giftcardproviders>['giftcards']
            >['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.giftcardproviders>['giftcards']
            >['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsKey() {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions',
    'POST',
  ] as const
}

export function usePostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.giftcardproviders>['giftcards']
            >['transactions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.giftcardproviders>['giftcards']
          >['transactions']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.giftcardproviders>['giftcards']
          >['transactions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.giftcardproviders>['giftcards']
            >['transactions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.giftcardproviders>['giftcards']
          >['transactions']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.giftcardproviders>['giftcards']
          >['transactions']['post']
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
                ReturnType<typeof client.giftcardproviders>['giftcards']
              >['transactions']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.giftcardproviders>['giftcards']
              >['transactions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/cancellations',
    params,
    params2,
    params3,
  ] as const
}

export function useGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['cancellations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['cancellations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['cancellations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions(params3)
          .cancellations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['cancellations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['cancellations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['cancellations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions(params3)
          .cancellations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsKey() {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/cancellations',
    'POST',
  ] as const
}

export function usePostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['cancellations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['cancellations']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['cancellations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['cancellations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['cancellations']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['cancellations']['post']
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
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
              >['cancellations']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
              >['cancellations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions(params3)
          .cancellations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/settlements',
    params,
    params2,
    params3,
  ] as const
}

export function useGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['settlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['settlements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['settlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions(params3)
          .settlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['settlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['settlements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['settlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions(params3)
          .settlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsKey() {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/settlements',
    'POST',
  ] as const
}

export function usePostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['settlements']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['settlements']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['settlements']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['settlements']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['settlements']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['settlements']['post']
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
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
              >['settlements']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
              >['settlements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions(params3)
          .settlements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{transactionID}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{transactionID}/authorization',
    params,
    params2,
    params3,
  ] as const
}

export function useGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['authorization']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['authorization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['authorization']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['authorization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions(params3)
          .authorization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['authorization']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['authorization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['authorization']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['authorization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .giftcardproviders(params)
          .giftcards(params2)
          .transactions(params3)
          .authorization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGiftcardprovidersGiftCardProviderIdKey(
  params: Parameters<typeof client.giftcardproviders>[0],
) {
  return ['giftcardproviders', '/giftcardproviders/{giftCardProviderId}', params] as const
}

export function useGetGiftcardprovidersGiftCardProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.giftcardproviders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.giftcardproviders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGiftcardprovidersGiftCardProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.giftcardproviders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGiftcardprovidersGiftCardProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.giftcardproviders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
